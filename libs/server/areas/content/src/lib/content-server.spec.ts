// @vitest-environment node
import { articleMother } from '@marketplace/entities/article/testing';
import { Article } from '@marketplace/entities/article/model';
import { Name, createPluginServer } from '@marketplace/server/testing';
import { contentServer } from './content-server';

const NEW_WORDS = {
  title: 'Lamps for everybody',
  summary: 'Brighter.',
  body: [{ id: 'b1', kind: 'heading', title: 'Watts', level: 2 }],
};

/** Written by Lena, who may write. Jonas may approve. */
const article = (changes: Partial<Article> = {}): Article =>
  articleMother.build({
    id: 'demo:1',
    kind: 'guide',
    status: 'draft',
    stage: 'review',
    title: 'Lamps',
    authorId: 'demo:lena',
    editorId: undefined,
    reviewerId: undefined,
    changes: undefined,
    translations: [],
    publishAt: undefined,
    ...changes,
  });

describe('a market that asks for approvals', () => {
  it('refuses whoever writes and wants to put it online themselves', async () => {
    const { put } = await setUp();

    expect(await put('lena', { status: 'published' })).toBe(403);
    expect(await put('lena', { stage: 'approved' })).toBe(403);
    expect(
      await put('lena', {
        status: 'scheduled',
        publishAt: '2099-01-01T00:00:00Z',
      }),
    ).toBe(403);
  });

  it('refuses words that nobody has seen, wherever somebody puts them', async () => {
    const online = article({ status: 'published', stage: 'approved' });
    const waiting = {
      ...online,
      stage: 'writing',
      changes: NEW_WORDS,
    } as Article;

    expect(await (await setUp([online])).put('lena', NEW_WORDS)).toBe(403);
    expect(
      await (
        await setUp([waiting])
      ).put('jonas', { body: [], stage: 'approved' }),
    ).toBe(403);
    expect(
      await (
        await setUp()
      ).put('jonas', { ...NEW_WORDS, status: 'published', stage: 'approved' }),
    ).toBe(403);
  });

  it('refuses a new article that says it was approved', async () => {
    const { server } = await setUp();
    const { id: _, ...draft } = article({ stage: 'approved' });

    const made = await server.signedIn('lena').post('/pages/article', draft);

    expect(made.statusCode).toBe(403);
  });

  it('lets somebody else approve it, in their own name', async () => {
    const { put, saved } = await setUp();

    expect(
      await put('jonas', { status: 'published', reviewerId: 'demo:dora' }),
    ).toBe(200);

    expect(await saved()).toMatchObject({
      status: 'published',
      stage: 'approved',
      reviewerId: 'demo:jonas',
    });
  });

  it('lets nobody approve what they wrote or changed', async () => {
    const own = await setUp([article({ authorId: 'demo:jonas' })]);
    const changed = await setUp([article({ editorId: 'demo:jonas' })]);

    expect(await own.put('jonas', { status: 'published' })).toBe(403);
    expect(await changed.put('jonas', { status: 'published' })).toBe(403);
  });

  it('asks again once a word changes, and takes it off the calendar', async () => {
    const planned = article({
      status: 'scheduled',
      stage: 'approved',
      publishAt: '2099-01-01T00:00:00Z',
    });
    const { put, saved } = await setUp([planned]);

    expect(await put('lena', NEW_WORDS)).toBe(200);

    expect(await saved()).toMatchObject({
      status: 'draft',
      stage: 'writing',
      editorId: 'demo:lena',
    });
    expect(await put('lena', { status: 'scheduled' })).toBe(403);
  });

  it('lets whoever writes move what was approved to another day', async () => {
    const { put } = await setUp([article({ stage: 'approved' })]);
    const publishAt = '2099-01-01T00:00:00Z';

    expect(await put('lena', { status: 'scheduled', publishAt })).toBe(200);
  });

  it('refuses translations of what people read already', async () => {
    const { put } = await setUp([
      article({ status: 'published', stage: 'approved' }),
    ]);
    const translations = [{ language: 'de', checked: true, ...NEW_WORDS }];

    expect(await put('lena', { translations })).toBe(403);
    expect(await put('lena', { tags: ['light'] })).toBe(200);
  });

  it('refuses to write into the guide itself', async () => {
    const { server } = await setUp();
    const write = (name: Name) =>
      server.signedIn(name).put('/pages/guide/demo:9', { title: 'Mine' });

    expect((await write('lena')).statusCode).toBe(403);
    expect((await write('jonas')).statusCode).toBe(200);
  });
});

describe('any market', () => {
  it('lets whoever writes publish, where nobody asks for approval', async () => {
    const { put, saved } = await setUp([article()], []);

    expect(await put('lena', { status: 'published' })).toBe(200);
    expect(await saved()).toMatchObject({ status: 'published' });
  });

  it('keeps whoever builds pages out of guides', async () => {
    const { server } = await setUp([article()], []);
    const builder = server.signedIn('gita', 'content.page-builder.manage');

    const guide = await builder.put('/pages/article/demo:1', { title: 'Mine' });
    const page = await builder.put('/pages/article/demo:1', { kind: 'page' });

    expect([guide.statusCode, page.statusCode]).toEqual([403, 403]);
  });
});

describe('the clock', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    vi.setSystemTime('2026-03-01T07:59:00Z');
  });
  afterEach(() => vi.useRealTimers());

  const planned = (changes: Partial<Article> = {}) =>
    article({
      status: 'scheduled',
      stage: 'approved',
      publishAt: '2026-03-01T08:00:30Z',
      ...changes,
    });

  it('puts articles online when their time has come, not before', async () => {
    const { server, saved } = await setUp([planned()]);

    await vi.advanceTimersByTimeAsync(60_000);
    expect(await saved()).toMatchObject({ status: 'scheduled' });
    await vi.advanceTimersByTimeAsync(60_000);

    await expect.poll(saved).toMatchObject({ status: 'published' });
    expect(server.told).toEqual([
      { to: 'demo:lena', topic: 'article.published' },
    ]);
  });

  it('keeps back what nobody approved, and goes on with the others', async () => {
    const { server } = await setUp([
      planned({ stage: 'review' }),
      planned({ id: 'demo:2' }),
    ]);

    await vi.advanceTimersByTimeAsync(120_000);

    await expect
      .poll(async () =>
        (await server.run(server.data.all('article'))).map(
          ({ status }) => status,
        ),
      )
      .toEqual(['draft', 'published']);
  });
});

async function setUp(
  articles: readonly Article[] = [article()],
  modules: string[] = ['content/approvals'],
) {
  const server = await createPluginServer(contentServer, {
    items: { article: articles, guide: [{ id: 'demo:9' }] },
    configuration: { modules },
  });
  return {
    server,
    /** What the server answers when somebody saves this. */
    put: async (name: Name, changes: object) => {
      const extra = name === 'jonas' ? ['content.articles.manage'] : [];
      const answer = await server
        .signedIn(name, ...extra)
        .put('/pages/article/demo:1', changes);
      return answer.statusCode;
    },
    saved: () => server.run(server.data.findOne('article', 'demo:1')),
  };
}

// @vitest-environment node
import { articleMother } from '@marketplace/entities/article/testing';
import { createTestServer } from './create-test-server';

const ARTICLE = '/api/markets/sneakers/articles/demo:1';
const ONLINE = { status: 'published', stage: 'approved' };

/** The whole way from a browser, past every check there is. */
describe('an article somebody has to approve', () => {
  it('goes online for whoever may approve, and never for its author', async () => {
    const all = await setUp(['content/approvals']);
    const [lena, jonas] = [
      await all.signedIn('lena'),
      await all.signedIn('jonas'),
    ];

    await lena.put(ARTICLE, { title: 'New lamps', stage: 'review' });
    const own = await lena.put(ARTICLE, ONLINE);
    const forged = await lena.put(ARTICLE, {
      ...ONLINE,
      editorId: 'demo:jonas',
      reviewerId: 'demo:jonas',
    });
    expect([own.statusCode, forged.statusCode]).toEqual([403, 403]);
    expect((await all.visitor().get(ARTICLE)).statusCode).toBe(404);

    expect((await jonas.put(ARTICLE, ONLINE)).statusCode).toBe(200);
    expect((await all.visitor().get(ARTICLE)).json()).toMatchObject({
      title: 'New lamps',
    });
  });

  it('goes online at once in a market that asks nobody', async () => {
    const all = await setUp();

    const changed = await (await all.signedIn('lena')).put(ARTICLE, ONLINE);

    expect(changed.statusCode).toBe(200);
  });

  const setUp = (modules?: readonly string[]) =>
    createTestServer({
      modules,
      items: {
        article: [
          articleMother.build({
            id: 'demo:1',
            kind: 'news',
            status: 'draft',
            stage: 'writing',
            authorId: 'demo:lena',
            changes: undefined,
          }),
        ],
      },
    });
});

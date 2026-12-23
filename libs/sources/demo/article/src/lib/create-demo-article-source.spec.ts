import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { ArticleDraft } from '@marketplace/entities/article/model';
import {
  articleProblem,
  publishArticle,
} from '@marketplace/entities/article/model';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoArticleSource } from './create-demo-article-source';

const harbour = mergeConfiguration({
  market: 'harbour',
  name: 'Harbour',
  catalog: {
    bicycle: {
      label: 'Bicycle',
      attributes: [
        { name: 'gears', label: 'Gears', type: 'number', required: true },
        {
          name: 'frame',
          label: 'Frame',
          type: 'single-choice',
          options: ['Steel', 'Aluminium', 'Carbon'],
        },
      ],
    },
  },
});
const draft: ArticleDraft = {
  kind: 'news',
  title: 'The pier is open',
  slug: 'pier-is-open',
  summary: 'Bring a coat.',
  body: [{ id: 'b1', kind: 'heading', title: 'Come early', level: 2 }],
  topic: 'Company',
  tags: [],
  language: 'en',
  authorId: 'demo:3',
  stage: 'writing',
  translations: [],
  figures: [],
  posts: [],
  unlisted: false,
};

describe(createDemoArticleSource, () => {
  it('has articles from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [
      item.authorName,
      item.editorName,
      item.reviewerName,
    ]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({
      status: 'draft',
      authorName: 'Noor Vale',
      views: 0,
    });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoArticleSource(harbour, connection);
    const elsewhere = createDemoArticleSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { title: 'The pier is open again' });

    expect(await here.find([id])).toMatchObject([
      { title: 'The pier is open again' },
    ]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

  it('keeps changes until they are published, and says when that was', async () => {
    const source = setup();
    const { id } = await source.create({
      ...draft,
      status: 'published',
    } as ArticleDraft);
    const changes = {
      title: 'The pier is closed',
      summary: 'Too windy.',
      body: draft.body,
    };

    const waiting = await source.change(id, { changes });
    const online = await source.change(id, publishArticle(waiting));

    expect(waiting).toMatchObject({ title: draft.title, changes });
    expect(online).toMatchObject({
      title: 'The pier is closed',
      changes: undefined,
    });
    expect(online.publishedAt).toBeDefined();
  });

  it('has one address for each', async () => {
    const source = setup();
    await source.create(draft);

    await expect(source.create(draft)).rejects.toMatchObject({
      status: 409,
      message: 'Another one has this address already',
    });
  });

  it('has nothing in it that breaks a rule', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    expect(items.map(articleProblem).filter(Boolean)).toEqual([]);
  });
});

function setup() {
  return createDemoArticleSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}

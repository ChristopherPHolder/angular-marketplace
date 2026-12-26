import { it } from '@effect/vitest';
import { Effect } from 'effect';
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
  it.effect(
    'keeps changes until they are published, and says when that was',
    () =>
      Effect.gen(function* () {
        const source = setup();
        const { id } = yield* source.create({
          ...draft,
          status: 'published',
        } as ArticleDraft);
        const changes = {
          title: 'The pier is closed',
          summary: 'Too windy.',
          body: draft.body,
        };

        const waiting = yield* source.change(id, { changes });
        const online = yield* source.change(id, publishArticle(waiting));

        expect(waiting).toMatchObject({ title: draft.title, changes });
        expect(online).toMatchObject({
          title: 'The pier is closed',
          changes: undefined,
        });
        expect(online.publishedAt).toBeDefined();
      }),
  );

  it.effect('has one address for each', () =>
    Effect.gen(function* () {
      const source = setup();
      yield* source.create(draft);

      expect(yield* Effect.flip(source.create(draft))).toMatchObject({
        _tag: 'Conflict',
        message: 'Another one has this address already',
      });
    }),
  );

  it.effect('has nothing in it that breaks a rule', () =>
    Effect.gen(function* () {
      const { items } = yield* setup().list({ pageSize: 200 });

      expect(items.map(articleProblem).filter(Boolean)).toEqual([]);
    }),
  );
});

function setup() {
  return createDemoArticleSource(
    harbour,
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}

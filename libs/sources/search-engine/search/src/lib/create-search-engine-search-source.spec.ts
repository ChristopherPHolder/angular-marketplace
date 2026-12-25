import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { EMPTY_QUERY } from '@marketplace/core/search/util';
import { createSearchEngineConnection } from '@marketplace/sources/search-engine/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createSearchEngineSearchSource } from './create-search-engine-search-source';

const boat = {
  id: 'dealer-feed:9',
  type: 'bicycle',
  title: 'Pellworth rowing boat',
  price: { amount: 480, currency: 'EUR' },
  sellerName: 'The Pier',
  categoryName: 'Boats',
  attributes: {
    frame: 'Larch',
    brand: { name: 'Pellworth & Sons', country: 'DE' },
  },
};
const oars = {
  ...boat,
  id: 'dealer-feed:10',
  title: 'Two oars',
  price: { amount: 30, currency: 'EUR' },
  attributes: { frame: 'Oak', insured: true },
};
const request = { ...EMPTY_QUERY, market: 'harbour', pageSize: 10, facets: [] };

describe(createSearchEngineSearchSource, () => {
  it.effect('finds what is in the demo, one page at a time', () =>
    Effect.gen(function* () {
      const source = setup();

      const first = yield* source.search(request);
      const second = yield* source.search({ ...request, page: 2 });

      // Of 180: the others are drafts, paused, sold or never got in.
      expect(first.total).toBe(149);
      expect(new Set([...first.items, ...second.items]).size).toBe(20);
    }),
  );

  it.effect('finds exactly what it was fed, without what is sold', () =>
    Effect.gen(function* () {
      const source = setup();

      source.feed([boat, { ...oars, status: 'sold' }]);

      expect(yield* source.search(request)).toMatchObject({
        items: ['dealer-feed:9'],
        total: 1,
      });
    }),
  );

  it.effect('sorts by numbers, and leaves out what costs more', () =>
    Effect.gen(function* () {
      const source = setup();
      source.feed([
        boat,
        oars,
        {
          ...boat,
          id: 'dealer-feed:11',
          price: { amount: 9_000, currency: 'EUR' },
        },
      ]);

      const { items } = yield* source.search({
        ...request,
        sort: 'price',
        filters: { price: { max: 600 } },
      });

      expect(items).toEqual(['dealer-feed:10', 'dealer-feed:9']);
    }),
  );

  it.effect('chooses and counts brands by their name', () =>
    Effect.gen(function* () {
      const source = setup();
      source.feed([boat, oars]);

      const { items, facets } = yield* source.search({
        ...request,
        filters: { brand: ['Pellworth & Sons'], insured: false },
        facets: ['brand', 'frame'],
      });

      expect(items).toEqual(['dealer-feed:9']);
      expect(facets).toEqual([
        { name: 'brand', options: [{ value: 'Pellworth & Sons', count: 1 }] },
        { name: 'frame', options: [{ value: 'Larch', count: 1 }] },
      ]);
    }),
  );

  it.effect(
    'suggests what starts like what was typed, the most common first',
    () =>
      Effect.gen(function* () {
        const source = setup();
        source.feed([boat, oars]);

        const suggestions = yield* source.suggest({
          market: 'harbour',
          text: 'boat',
          limit: 5,
        });

        expect(suggestions).toEqual(['Boats', 'Pellworth rowing boat']);
        expect(
          yield* source.suggest({ market: 'harbour', text: ' ', limit: 5 }),
        ).toEqual([]);
      }),
  );

  it.effect('goes on with what it had when it can’t be filled', () =>
    Effect.gen(function* () {
      const answer = { hits: [{ objectId: 'demo:7' }], nbHits: 1, facets: {} };
      const connection = createSearchEngineConnection({
        fetch: async (input) =>
          String(input).endsWith('/query')
            ? Response.json(answer)
            : new Response('{}', { status: 500 }),
      });
      const source = createSearchEngineSearchSource(harbour, connection);

      source.feed([boat]);

      expect((yield* source.search(request)).items).toEqual(['demo:7']);
    }),
  );
});

const harbour = mergeConfiguration({
  market: 'harbour',
  catalog: {
    bicycle: {
      label: 'Bicycle',
      attributes: [
        {
          name: 'frame',
          label: 'Frame',
          type: 'single-choice',
          options: ['Steel'],
          required: true,
        },
      ],
    },
  },
});

function setup() {
  return createSearchEngineSearchSource(
    harbour,
    createSearchEngineConnection({ now: fixedClock().now }),
  );
}

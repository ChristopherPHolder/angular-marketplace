import { it } from '@effect/vitest';
import { Effect } from 'effect';
import {
  SearchTuning,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { EMPTY_QUERY } from '@marketplace/core/search/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoSearchSource } from './create-demo-search-source';

const boat = {
  id: 'dealer-feed:9',
  type: 'bicycle',
  title: 'Pellworth rowing boat',
  price: { amount: 480, currency: 'EUR' },
  sellerId: 'dealer-feed:1',
  sellerName: 'The Pier',
  categoryName: 'Boats',
  attributes: { frame: 'Larch' },
};
const request = { ...EMPTY_QUERY, market: 'harbour', pageSize: 10, facets: [] };

describe(createDemoSearchSource, () => {
  it.effect('finds everything somebody can buy, one page at a time', () =>
    Effect.gen(function* () {
      const source = setup();

      const first = yield* source.search(request);
      const second = yield* source.search({ ...request, page: 2 });

      // Of 180: the others are drafts, paused, sold or never got in.
      expect(first.total).toBe(149);
      expect(new Set([...first.items, ...second.items]).size).toBe(20);
    }),
  );

  it.effect(
    'finds by what is said about a listing, not only by its title',
    () =>
      Effect.gen(function* () {
        const { total, facets } = yield* setup().search({
          ...request,
          text: 'steel',
          facets: ['frame'],
        });

        expect(total).toBeGreaterThan(0);
        expect(facets).toEqual([
          { name: 'frame', options: [{ value: 'Steel', count: total }] },
        ]);
      }),
  );

  it.effect('counts brands by their name, and finds one by it', () =>
    Effect.gen(function* () {
      const source = setup();
      const brand = { name: 'Pellworth & Sons', country: 'DE' };
      source.feed([{ ...boat, attributes: { frame: 'Larch', brand } }]);

      const { items, facets } = yield* source.search({
        ...request,
        filters: { brand: ['Pellworth & Sons'] },
        facets: ['brand'],
      });

      expect(items).toEqual(['dealer-feed:9']);
      expect(facets).toEqual([
        { name: 'brand', options: [{ value: 'Pellworth & Sons', count: 1 }] },
      ]);
    }),
  );

  it.effect('puts what a seller pays for first, then what is new', () =>
    Effect.gen(function* () {
      const source = setup({ ranking: { sponsored: 1, newListings: 1 } });
      source.feed([
        { ...boat, id: 'old', publishedAt: '2026-01-01T00:00:00Z' },
        { ...boat, id: 'new', publishedAt: '2026-03-01T00:00:00Z' },
        { ...boat, id: 'paid', sponsored: true },
      ]);

      expect((yield* source.search(request)).items).toEqual([
        'paid',
        'new',
        'old',
      ]);
    }),
  );

  it.effect('finds what is sold only where the market shows it', () =>
    Effect.gen(function* () {
      const sold = { ...boat, id: 'sold', status: 'sold' };
      const hiding = setup();
      hiding.feed([boat, sold]);
      const showing = setup({ findsSold: true });
      showing.feed([boat, sold]);

      expect((yield* hiding.search(request)).total).toBe(1);
      expect((yield* showing.search(request)).total).toBe(2);
    }),
  );

  it.effect('finds what is sold for one currency', () =>
    Effect.gen(function* () {
      const source = setup();
      const abroad = { amount: 480, currency: 'USD' };
      source.feed([boat, { ...boat, id: 'abroad', price: abroad }]);

      const { items } = yield* source.search({
        ...request,
        filters: { currency: ['USD'] },
      });

      expect(items).toEqual(['abroad']);
    }),
  );

  it.effect('leaves out what costs more, cheapest first', () =>
    Effect.gen(function* () {
      const source = setup();
      const oars = {
        ...boat,
        id: 'dealer-feed:10',
        price: { amount: 30, currency: 'EUR' },
      };
      const yacht = {
        ...boat,
        id: 'dealer-feed:11',
        price: { amount: 90_000, currency: 'EUR' },
      };
      source.feed([boat, yacht, oars]);

      const { items, total } = yield* source.search({
        ...request,
        sort: 'price',
        filters: { price: { max: 600 } },
      });

      expect(items).toEqual(['dealer-feed:10', 'dealer-feed:9']);
      expect(total).toBe(2);
    }),
  );

  it.effect('forgets the demo’s own listings once it is fed', () =>
    Effect.gen(function* () {
      const source = setup();

      source.feed([boat]);

      expect(yield* source.search(request)).toMatchObject({
        items: ['dealer-feed:9'],
        total: 1,
      });
      expect(
        yield* source.suggest({ market: 'harbour', text: 'comet', limit: 5 }),
      ).toEqual([]);
    }),
  );

  it.effect('finds what another source brought, until it is sold', () =>
    Effect.gen(function* () {
      const source = setup();
      const rowing = { ...request, text: 'rowing boat' };

      source.feed([boat]);
      expect((yield* source.search(rowing)).items).toEqual(['dealer-feed:9']);
      source.feed([{ ...boat, status: 'sold' }]);

      expect((yield* source.search(rowing)).items).toEqual([]);
    }),
  );

  it.effect(
    'suggests what starts like what was typed, the most common first',
    () =>
      Effect.gen(function* () {
        const source = setup();
        source.feed([
          boat,
          { ...boat, id: 'dealer-feed:10', title: 'Boat trailer' },
        ]);

        const suggestions = yield* source.suggest({
          market: 'harbour',
          text: 'boat',
          limit: 5,
        });

        expect(suggestions).toEqual([
          'Boats',
          'Boat trailer',
          'Pellworth rowing boat',
        ]);
        expect(
          yield* source.suggest({ market: 'harbour', text: ' ', limit: 5 }),
        ).toEqual([]);
      }),
  );
});

function setup(search?: SearchTuning) {
  const harbour = mergeConfiguration({
    market: 'harbour',
    search,
    catalog: {
      bicycle: {
        label: 'Bicycle',
        attributes: [
          {
            name: 'frame',
            label: 'Frame',
            type: 'single-choice',
            options: ['Steel', 'Carbon'],
            required: true,
          },
        ],
      },
    },
  });
  return createDemoSearchSource(
    harbour,
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}

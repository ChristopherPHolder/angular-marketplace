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
  it('finds everything somebody can buy, one page at a time', async () => {
    const source = setup();

    const first = await source.search(request);
    const second = await source.search({ ...request, page: 2 });

    // Of 180: the others are drafts, paused, sold or never got in.
    expect(first.total).toBe(149);
    expect(new Set([...first.items, ...second.items]).size).toBe(20);
  });

  it('finds by what is said about a listing, not only by its title', async () => {
    const { total, facets } = await setup().search({
      ...request,
      text: 'steel',
      facets: ['frame'],
    });

    expect(total).toBeGreaterThan(0);
    expect(facets).toEqual([
      { name: 'frame', options: [{ value: 'Steel', count: total }] },
    ]);
  });

  it('counts brands by their name, and finds one by it', async () => {
    const source = setup();
    const brand = { name: 'Pellworth & Sons', country: 'DE' };
    source.feed([{ ...boat, attributes: { frame: 'Larch', brand } }]);

    const { items, facets } = await source.search({
      ...request,
      filters: { brand: ['Pellworth & Sons'] },
      facets: ['brand'],
    });

    expect(items).toEqual(['dealer-feed:9']);
    expect(facets).toEqual([
      { name: 'brand', options: [{ value: 'Pellworth & Sons', count: 1 }] },
    ]);
  });

  it('puts what a seller pays for first, then what is new', async () => {
    const source = setup({ ranking: { sponsored: 1, newListings: 1 } });
    source.feed([
      { ...boat, id: 'old', publishedAt: '2026-01-01T00:00:00Z' },
      { ...boat, id: 'new', publishedAt: '2026-03-01T00:00:00Z' },
      { ...boat, id: 'paid', sponsored: true },
    ]);

    expect((await source.search(request)).items).toEqual([
      'paid',
      'new',
      'old',
    ]);
  });

  it('finds what is sold only where the market shows it', async () => {
    const sold = { ...boat, id: 'sold', status: 'sold' };
    const hiding = setup();
    hiding.feed([boat, sold]);
    const showing = setup({ findsSold: true });
    showing.feed([boat, sold]);

    expect((await hiding.search(request)).total).toBe(1);
    expect((await showing.search(request)).total).toBe(2);
  });

  it('finds what is sold for one currency', async () => {
    const source = setup();
    const abroad = { amount: 480, currency: 'USD' };
    source.feed([boat, { ...boat, id: 'abroad', price: abroad }]);

    const { items } = await source.search({
      ...request,
      filters: { currency: ['USD'] },
    });

    expect(items).toEqual(['abroad']);
  });

  it('leaves out what costs more, cheapest first', async () => {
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

    const { items, total } = await source.search({
      ...request,
      sort: 'price',
      filters: { price: { max: 600 } },
    });

    expect(items).toEqual(['dealer-feed:10', 'dealer-feed:9']);
    expect(total).toBe(2);
  });

  it('forgets the demo’s own listings once it is fed', async () => {
    const source = setup();

    source.feed([boat]);

    expect(await source.search(request)).toMatchObject({
      items: ['dealer-feed:9'],
      total: 1,
    });
    expect(
      await source.suggest({ market: 'harbour', text: 'comet', limit: 5 }),
    ).toEqual([]);
  });

  it('finds what another source brought, until it is sold', async () => {
    const source = setup();
    const rowing = { ...request, text: 'rowing boat' };

    source.feed([boat]);
    expect((await source.search(rowing)).items).toEqual(['dealer-feed:9']);
    source.feed([{ ...boat, status: 'sold' }]);

    expect((await source.search(rowing)).items).toEqual([]);
  });

  it('suggests what starts like what was typed, the most common first', async () => {
    const source = setup();
    source.feed([
      boat,
      { ...boat, id: 'dealer-feed:10', title: 'Boat trailer' },
    ]);

    const suggestions = await source.suggest({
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
      await source.suggest({ market: 'harbour', text: ' ', limit: 5 }),
    ).toEqual([]);
  });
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
    createDemoConnection({ now: fixedClock().now }),
  );
}

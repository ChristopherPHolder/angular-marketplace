import { mergeConfiguration } from '@marketplace/core/configuration/util';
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

  it('leaves out what costs more, cheapest first', async () => {
    const source = setup();
    source.feed([{ ...boat, price: { amount: 1, currency: 'EUR' } }]);

    const { items, total } = await source.search({
      ...request,
      sort: 'price',
      filters: { price: { max: 600 } },
    });

    expect(items[0]).toBe('dealer-feed:9');
    expect(total).toBeLessThan(181);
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

function setup() {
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

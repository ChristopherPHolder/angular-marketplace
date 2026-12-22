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
  it('finds what is in the demo, one page at a time', async () => {
    const source = setup();

    const first = await source.search(request);
    const second = await source.search({ ...request, page: 2 });

    // Of 180: the others are drafts, paused, sold or never got in.
    expect(first.total).toBe(149);
    expect(new Set([...first.items, ...second.items]).size).toBe(20);
  });

  it('finds exactly what it was fed, without what is sold', async () => {
    const source = setup();

    source.feed([boat, { ...oars, status: 'sold' }]);

    expect(await source.search(request)).toMatchObject({
      items: ['dealer-feed:9'],
      total: 1,
    });
  });

  it('sorts by numbers, and leaves out what costs more', async () => {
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

    const { items } = await source.search({
      ...request,
      sort: 'price',
      filters: { price: { max: 600 } },
    });

    expect(items).toEqual(['dealer-feed:10', 'dealer-feed:9']);
  });

  it('chooses and counts brands by their name', async () => {
    const source = setup();
    source.feed([boat, oars]);

    const { items, facets } = await source.search({
      ...request,
      filters: { brand: ['Pellworth & Sons'], insured: false },
      facets: ['brand', 'frame'],
    });

    expect(items).toEqual(['dealer-feed:9']);
    expect(facets).toEqual([
      { name: 'brand', options: [{ value: 'Pellworth & Sons', count: 1 }] },
      { name: 'frame', options: [{ value: 'Larch', count: 1 }] },
    ]);
  });

  it('suggests what starts like what was typed, the most common first', async () => {
    const source = setup();
    source.feed([boat, oars]);

    const suggestions = await source.suggest({
      market: 'harbour',
      text: 'boat',
      limit: 5,
    });

    expect(suggestions).toEqual(['Boats', 'Pellworth rowing boat']);
    expect(
      await source.suggest({ market: 'harbour', text: ' ', limit: 5 }),
    ).toEqual([]);
  });

  it('goes on with what it had when it can’t be filled', async () => {
    const answer = { hits: [{ objectId: 'demo:7' }], nbHits: 1, facets: {} };
    const connection = createSearchEngineConnection({
      fetch: async (input) =>
        String(input).endsWith('/query')
          ? Response.json(answer)
          : new Response('{}', { status: 500 }),
    });
    const source = createSearchEngineSearchSource(harbour, connection);

    source.feed([boat]);

    expect((await source.search(request)).items).toEqual(['demo:7']);
  });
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

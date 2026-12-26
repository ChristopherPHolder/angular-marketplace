// @vitest-environment node
import { Effect, Layer } from 'effect';
import { SearchRequest, SearchSource } from '@marketplace/core/search/contract';
import { categoryMother } from '@marketplace/entities/category/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { sellerMother } from '@marketplace/entities/seller/testing';
import {
  MarketServerOptions,
  createMarketServer,
} from '@marketplace/server/testing';
import { entityRoutes } from '@marketplace/server/entities';
import { SearchIndexes } from './search-indexes';
import { searchRoutes } from './search-routes';

const createTestServer = (options: MarketServerOptions) =>
  createMarketServer(
    Layer.mergeAll(searchRoutes, entityRoutes).pipe(
      Layer.provide(SearchIndexes.layer),
    ),
    options,
  );

const SNEAKERS = '/api/markets/sneakers';
const items = {
  listing: [
    listingMother.build({ id: 'demo:1', title: 'Red', status: 'live' }),
    listingMother.build({ id: 'demo:2', title: 'Blue', status: 'live' }),
    listingMother.build({ id: 'demo:3', title: 'Secret', status: 'draft' }),
  ],
};

describe('searchRoutes', () => {
  it('shows what the index found, in its order', async () => {
    const { visitor } = await setUp(['demo:2', 'demo:1']);

    const { items, total } = (await visitor.get(`${SNEAKERS}/search`)).json();

    expect(items.map(({ title }: { title: string }) => title)).toEqual([
      'Blue',
      'Red',
    ]);
    expect(total).toBe(2);
  });

  it('leaves out what is gone, or was never public', async () => {
    const { visitor } = await setUp(['demo:3', 'demo:9', 'demo:1']);

    const { items } = (await visitor.get(`${SNEAKERS}/search`)).json();

    expect(items.map(({ id }: { id: string }) => id)).toEqual(['demo:1']);
  });

  it('hands over the whole question', async () => {
    const { visitor, index } = await setUp([]);

    await visitor.get(
      `${SNEAKERS}/search?q=run&f.size=2..4&sort=-price&page=999999`,
    );

    expect(index.asked).toMatchObject({
      market: 'sneakers',
      text: 'run',
      filters: { size: { min: 2, max: 4 } },
      sort: '-price',
      page: 500,
      pageSize: 24,
    });
  });

  it('asks for everything below a category as well', async () => {
    const { visitor, index } = await setUp([], {
      category: [
        categoryMother.build({ id: 'demo:1', parentId: undefined }),
        categoryMother.build({ id: 'demo:2', parentId: 'demo:1' }),
        categoryMother.build({ id: 'demo:3', parentId: 'demo:2' }),
        categoryMother.build({ id: 'demo:4', parentId: undefined }),
      ],
    });

    await visitor.get(`${SNEAKERS}/search?f.categoryId=demo:1`);

    expect(index.asked?.filters).toEqual({
      categoryId: ['demo:1', 'demo:2', 'demo:3'],
    });
  });

  it('suggests something once there is a letter', async () => {
    const { visitor } = await setUp([]);

    const nothing = await visitor.get(`${SNEAKERS}/suggestions?text=%20`);
    const some = await visitor.get(`${SNEAKERS}/suggestions?text=ru`);

    expect(nothing.json()).toEqual([]);
    expect(some.json()).toEqual(['ru shoes']);
  });

  it('says so when the market has no index', async () => {
    const server = await createTestServer({ items });

    const answer = await server.visitor().get(`${SNEAKERS}/search`);

    expect(answer.statusCode).toBe(503);
  });

  it('tells the index about listings of other systems', async () => {
    const index = new FedIndexFake();
    const server = await createTestServer({
      items,
      feed: {
        listing: [
          listingMother.build({ id: 'feed:7', title: 'Green', status: 'live' }),
        ],
      },
      services: { search: index },
      sources: { listing: [{ use: 'feed' }, { use: 'demo' }] },
    });
    const visitor = server.visitor();

    await Promise.all([
      visitor.get(`${SNEAKERS}/search`),
      visitor.get(`${SNEAKERS}/search`),
    ]);

    expect(index.fed).toEqual([['demo:1', 'demo:2', 'feed:7']]);
  });

  it('finds what a seller just changed', async () => {
    const index = new FedIndexFake();
    const own = listingMother.build({
      id: 'feed:7',
      status: 'live',
      sellerId: 'demo:kicks',
    });
    const server = await createTestServer({
      feed: { listing: [own] },
      services: { search: index },
      sources: { listing: [{ use: 'feed' }] },
    });
    const ben = await server.signedIn('ben');

    await ben.get(`${SNEAKERS}/search`);
    await ben.put(`${SNEAKERS}/listings/feed:7`, { title: 'Now in green' });
    await ben.get(`${SNEAKERS}/search`);

    expect(index.fed).toHaveLength(2);
  });

  it('tells the index only what everybody may see', async () => {
    const index = new FedIndexFake();
    const server = await createTestServer({
      items: {
        listing: [
          listingMother.build({
            id: 'demo:1',
            status: 'live',
            sellerId: 'demo:a',
          }),
          listingMother.build({
            id: 'demo:2',
            status: 'live',
            sellerId: 'demo:b',
          }),
          listingMother.build({
            id: 'demo:3',
            status: 'draft',
            sellerId: 'demo:a',
          }),
        ],
        seller: [
          sellerMother.build({ id: 'demo:a', status: 'active' }),
          sellerMother.build({ id: 'demo:b', status: 'blocked' }),
        ],
      },
      services: { search: index },
    });

    await server.visitor().get(`${SNEAKERS}/search`);

    expect(index.fed).toEqual([['demo:1']]);
  });

  async function setUp(
    found: readonly string[],
    more: MarketServerOptions['items'] = {},
  ) {
    const index = new IndexFake(found);
    const server = await createTestServer({
      items: { ...items, ...more },
      services: { search: index },
    });
    return { visitor: server.visitor(), index };
  }
});

/** Finds the same, whatever somebody looks for. */
class IndexFake implements SearchSource {
  asked: SearchRequest | undefined;

  constructor(private readonly found: readonly string[]) {}

  search(request: SearchRequest) {
    return Effect.sync(() => {
      this.asked = request;
      const { found } = this;
      return { items: found, total: found.length, pageSize: 24, facets: [] };
    });
  }

  suggest({ text }: { text: string }) {
    return Effect.succeed([`${text} shoes`]);
  }
}

/** Remembers the ids of everything it was told, each time. */
class FedIndexFake extends IndexFake {
  readonly fed: string[][] = [];

  constructor() {
    super([]);
  }

  feed(listings: readonly { readonly id: string }[]): void {
    this.fed.push(listings.map(({ id }) => id).sort());
  }
}

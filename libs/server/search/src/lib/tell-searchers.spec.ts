// @vitest-environment node
import { Effect, Layer } from 'effect';
import { SearchRequest, SearchSource } from '@marketplace/core/search/contract';
import type { Listing } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import type { SavedSearch } from '@marketplace/entities/saved-search/model';
import { savedSearchMother } from '@marketplace/entities/saved-search/testing';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { LiveHub } from '@marketplace/server/live';
import { Item } from '@marketplace/server/open-market';
import { createMarketServer } from '@marketplace/server/testing';
import { SearchIndexes } from './search-indexes';
import { tellSearchers } from './tell-searchers';

const ADA = 'demo:ada';
const BEN = 'demo:ben';
const EVE = 'demo:eve';

describe('tellSearchers', () => {
  it('tells whoever looks for it, once, and neither the seller nor who wants quiet', async () => {
    const heard = await publish({}, [
      saved(ADA, 'q=lamp'),
      saved(ADA, 'f.price=..900&q=lamp'),
      saved(ADA, 'q=desk'),
      saved(BEN, 'q=lamp'),
      { ...saved(EVE, 'q=lamp'), status: 'quiet' },
    ]);

    expect(heard).toMatchObject([
      {
        recipientId: ADA,
        topic: 'search.new-match',
        title: 'New for your search “Lamps”',
        link: 'listing/details/demo:lamp',
      },
    ]);
  });

  it.each<[string, Partial<Listing>, Listing['status'] | undefined]>([
    ['is still a draft', { status: 'draft' }, undefined],
    ['only became cheaper', {}, 'live'],
    ['is back from a pause', {}, 'paused'],
  ])('keeps quiet about one that %s', async (_, changes, before) => {
    expect(await publish(changes, [saved(ADA, 'q=lamp')], before)).toEqual([]);
  });

  const saved = (userId: string, query: string): SavedSearch =>
    savedSearchMother.build({
      id: `demo:${userId}:${query}`,
      userId,
      query,
      name: 'Lamps',
      status: 'watching',
    });

  /** @returns what is in the inboxes after it */
  async function publish(
    changes: Partial<Listing>,
    searches: readonly SavedSearch[],
    before?: Listing['status'],
  ) {
    const lamp = listingMother.build({
      id: 'demo:lamp',
      sellerId: 'demo:kicks',
      status: 'live',
      ...changes,
    });
    const server = await createMarketServer(
      Layer.merge(LiveHub.layer, SearchIndexes.layer),
      {
        items: {
          listing: [lamp],
          seller: [sellerMother.build({ id: 'demo:kicks', userId: BEN })],
          category: [],
          'saved-search': searches,
          notification: [],
        },
        services: { search: new LampIndex() },
        expandModules: (chosen) => [...chosen, 'search/saved-searches'],
      },
    );
    const market = await server.market();
    const item = lamp as unknown as Item;
    await server.run(
      tellSearchers({
        market,
        kind: 'listing',
        item,
        visitor: { user: undefined },
        ...(before && { before: { ...item, status: before } }),
      }),
    );
    return server.run(market.data.all('notification'));
  }
});

/** There is only a lamp, and it knows its name. */
class LampIndex implements SearchSource {
  search({ text }: SearchRequest) {
    const items = text === 'lamp' ? ['demo:lamp'] : [];
    return Effect.succeed({
      items,
      total: items.length,
      pageSize: 24,
      facets: [],
    });
  }

  suggest() {
    return Effect.succeed([]);
  }
}

import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { ListingSource } from '@marketplace/entities/listing/contract';
import { selectListings } from '@marketplace/entities/listing/model';
import {
  DealerFeedConnection,
  toOwnId,
} from '@marketplace/sources/dealer-feed/connection';
import { toListing } from './to-listing';

/** Listings from the dealer feed. The file only goes one way: dealers change their stock at home. */
export function createDealerFeedListingSource(
  market: MarketConfiguration,
  connection: DealerFeedConnection,
): ListingSource {
  const account = connection.account(market);
  return {
    cannot: ['create', 'change', 'remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectListings((await account.all('stock')).map(toListing), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('stock', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toListing);
    },
    create: () => refuse('make'),
    change: () => refuse('change'),
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} listings in the dealer feed from here`,
  );
}

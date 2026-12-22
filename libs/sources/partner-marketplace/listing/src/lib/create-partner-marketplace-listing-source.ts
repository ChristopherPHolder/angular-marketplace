import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { ListingSource } from '@marketplace/entities/listing/contract';
import { selectListings } from '@marketplace/entities/listing/model';
import {
  PartnerMarketplaceConnection,
  toOwnId,
} from '@marketplace/sources/partner-marketplace/connection';
import { toListing } from './to-listing';

/** Listings from the partner marketplace. Only its own sellers can change something there. */
export function createPartnerMarketplaceListingSource(
  market: MarketConfiguration,
  connection: PartnerMarketplaceConnection,
): ListingSource {
  const account = connection.account(market);
  return {
    cannot: ['create', 'change', 'remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectListings((await account.all('ads')).map(toListing), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('ads', toOwnId(id))),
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
    `Nobody can ${what} listings in the partner marketplace from here`,
  );
}

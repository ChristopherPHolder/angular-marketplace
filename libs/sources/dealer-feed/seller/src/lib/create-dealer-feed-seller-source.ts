import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { SellerSource } from '@marketplace/entities/seller/contract';
import { selectSellers } from '@marketplace/entities/seller/model';
import {
  DealerFeedConnection,
  toOwnId,
} from '@marketplace/sources/dealer-feed/connection';
import { toSeller } from './to-seller';

/** Sellers from the dealer feed. */
export function createDealerFeedSellerSource(
  market: MarketConfiguration,
  connection: DealerFeedConnection,
): SellerSource {
  const account = connection.account(market);
  return {
    cannot: ['create', 'change', 'remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectSellers((await account.all('dealers')).map(toSeller), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('dealers', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toSeller);
    },
    create: () => refuse('make'),
    change: () => refuse('change'),
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} sellers in the dealer feed from here`,
  );
}

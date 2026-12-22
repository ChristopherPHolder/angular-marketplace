import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { SellerSource } from '@marketplace/entities/seller/contract';
import { selectSellers } from '@marketplace/entities/seller/model';
import {
  PartnerMarketplaceConnection,
  toOwnId,
} from '@marketplace/sources/partner-marketplace/connection';
import { toSeller } from './to-seller';

/** Sellers from the partner marketplace. */
export function createPartnerMarketplaceSellerSource(
  market: MarketConfiguration,
  connection: PartnerMarketplaceConnection,
): SellerSource {
  const account = connection.account(market);
  return {
    cannot: ['create', 'change', 'remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectSellers((await account.all('shops')).map(toSeller), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('shops', toOwnId(id))),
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
    `Nobody can ${what} sellers in the partner marketplace from here`,
  );
}

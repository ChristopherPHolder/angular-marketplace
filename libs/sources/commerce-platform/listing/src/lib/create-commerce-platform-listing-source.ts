import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { ListingSource } from '@marketplace/entities/listing/contract';
import {
  canListingBecome,
  selectListings,
} from '@marketplace/entities/listing/model';
import {
  CommercePlatformConnection,
  toOwnId,
} from '@marketplace/sources/commerce-platform/connection';
import { fromListing, toListing } from './to-listing';

/** Listings from the shop system. */
export function createCommercePlatformListingSource(
  market: MarketConfiguration,
  connection: CommercePlatformConnection,
): ListingSource {
  const account = connection.account(market);
  return {
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectListings((await account.all('products')).map(toListing), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('products', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toListing);
    },
    create: async (draft) =>
      toListing(await account.create('products', fromListing(draft))),
    async change(id, changes) {
      const theirs = await account.one('products', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no listing ${id}`);
      const before = toListing(theirs);
      if (changes.status && !canListingBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This listing is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toListing(
        await account.change(
          'products',
          theirs.id,
          fromListing({ ...before, ...changes }),
        ),
      );
    },
    remove: (id) => account.remove('products', toOwnId(id)),
  };
}

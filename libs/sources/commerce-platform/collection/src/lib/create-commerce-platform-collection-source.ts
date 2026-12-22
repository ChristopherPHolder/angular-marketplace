import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { CollectionSource } from '@marketplace/entities/collection/contract';
import {
  canCollectionBecome,
  selectCollections,
} from '@marketplace/entities/collection/model';
import {
  CommercePlatformConnection,
  toOwnId,
} from '@marketplace/sources/commerce-platform/connection';
import { fromCollection, toCollection } from './to-collection';

/** Collections from the shop system. */
export function createCommercePlatformCollectionSource(
  market: MarketConfiguration,
  connection: CommercePlatformConnection,
): CollectionSource {
  const account = connection.account(market);
  return {
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectCollections(
        (await account.all('lookbooks')).map(toCollection),
        request,
      ),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('lookbooks', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toCollection);
    },
    create: async (draft) =>
      toCollection(await account.create('lookbooks', fromCollection(draft))),
    async change(id, changes) {
      const theirs = await account.one('lookbooks', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no collection ${id}`);
      const before = toCollection(theirs);
      if (changes.status && !canCollectionBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This collection is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toCollection(
        await account.change(
          'lookbooks',
          theirs.id,
          fromCollection({ ...before, ...changes }),
        ),
      );
    },
    remove: (id) => account.remove('lookbooks', toOwnId(id)),
  };
}

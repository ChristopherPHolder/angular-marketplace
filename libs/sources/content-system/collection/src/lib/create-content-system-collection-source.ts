import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { CollectionSource } from '@marketplace/entities/collection/contract';
import {
  canCollectionBecome,
  selectCollections,
} from '@marketplace/entities/collection/model';
import {
  ContentSystemConnection,
  toOwnId,
} from '@marketplace/sources/content-system/connection';
import { fromCollection, toCollection } from './to-collection';

/** Collections from the content system. */
export function createContentSystemCollectionSource(
  market: MarketConfiguration,
  connection: ContentSystemConnection,
): CollectionSource {
  const account = connection.account(market);
  return {
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectCollections(
        (await account.all('selections')).map(toCollection),
        request,
      ),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('selections', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toCollection);
    },
    create: async (draft) =>
      toCollection(await account.create('selections', fromCollection(draft))),
    async change(id, changes) {
      const theirs = await account.one('selections', toOwnId(id));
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
          'selections',
          theirs.id,
          fromCollection({ ...before, ...changes }),
        ),
      );
    },
    remove: (id) => account.remove('selections', toOwnId(id)),
  };
}

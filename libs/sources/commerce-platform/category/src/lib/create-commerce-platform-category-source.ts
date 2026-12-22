import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { CategorySource } from '@marketplace/entities/category/contract';
import {
  canCategoryBecome,
  selectCategories,
} from '@marketplace/entities/category/model';
import {
  CommercePlatformConnection,
  toOwnId,
} from '@marketplace/sources/commerce-platform/connection';
import { fromCategory, toCategory } from './to-category';

/** Categories from the shop system. */
export function createCommercePlatformCategorySource(
  market: MarketConfiguration,
  connection: CommercePlatformConnection,
): CategorySource {
  const account = connection.account(market);
  return {
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectCategories(
        (await account.all('collections')).map(toCategory),
        request,
      ),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('collections', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toCategory);
    },
    create: async (draft) =>
      toCategory(await account.create('collections', fromCategory(draft))),
    async change(id, changes) {
      const theirs = await account.one('collections', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no category ${id}`);
      const before = toCategory(theirs);
      if (changes.status && !canCategoryBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This category is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toCategory(
        await account.change(
          'collections',
          theirs.id,
          fromCategory({ ...before, ...changes }),
        ),
      );
    },
    remove: (id) => account.remove('collections', toOwnId(id)),
  };
}

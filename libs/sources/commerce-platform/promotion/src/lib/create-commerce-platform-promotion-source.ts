import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { PromotionSource } from '@marketplace/entities/promotion/contract';
import {
  canPromotionBecome,
  selectPromotions,
} from '@marketplace/entities/promotion/model';
import {
  CommercePlatformConnection,
  toOwnId,
} from '@marketplace/sources/commerce-platform/connection';
import { fromPromotion, toPromotion } from './to-promotion';

/** Promotions from the shop system. */
export function createCommercePlatformPromotionSource(
  market: MarketConfiguration,
  connection: CommercePlatformConnection,
): PromotionSource {
  const account = connection.account(market);
  return {
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectPromotions(
        (await account.all('discounts')).map(toPromotion),
        request,
      ),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('discounts', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toPromotion);
    },
    create: async (draft) =>
      toPromotion(await account.create('discounts', fromPromotion(draft))),
    async change(id, changes) {
      const theirs = await account.one('discounts', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no promotion ${id}`);
      const before = toPromotion(theirs);
      if (changes.status && !canPromotionBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This promotion is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toPromotion(
        await account.change(
          'discounts',
          theirs.id,
          fromPromotion({ ...before, ...changes }),
        ),
      );
    },
    remove: (id) => account.remove('discounts', toOwnId(id)),
  };
}

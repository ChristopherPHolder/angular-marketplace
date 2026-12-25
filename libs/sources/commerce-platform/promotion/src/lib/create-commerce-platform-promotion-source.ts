import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Promotion,
  PROMOTION_KIND,
  PromotionDraft,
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
): DataSource<Promotion, PromotionDraft> {
  return providerSource({
    kind: PROMOTION_KIND,
    account: connection.account(market),
    resource: 'discounts',
    toOwnId,
    toOurs: toPromotion,
    toTheirs: fromPromotion,
  });
}

import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Promotion,
  PROMOTION_KIND,
  PromotionDraft,
} from '@marketplace/entities/promotion/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { PromotionRecord, makePromotions } from './make-promotions';

/** Promotions that live in memory. What people change stays until the server stops. */
export function createDemoPromotionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Promotion, PromotionDraft> {
  const demo = connection.market(market);

  const settle = (item: PromotionRecord): Promotion => ({
    ...item,
    sellerName: item.sellerId
      ? demo.nameOf('seller', item.sellerId)
      : undefined,
  });
  const table = demo.tableOf(PROMOTION_KIND, makePromotions, settle);

  return demoSource<Promotion, PromotionDraft, PromotionRecord>({
    kind: PROMOTION_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', used: 0, ...draft, id }),
    settle,
  });
}

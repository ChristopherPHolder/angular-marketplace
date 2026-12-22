import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { PromotionSource } from '@marketplace/entities/promotion/contract';
import {
  Promotion,
  PromotionDraft,
  canPromotionBecome,
  promotionTitle,
  selectPromotions,
} from '@marketplace/entities/promotion/model';

import { makePromotions } from './make-promotions';

/** Promotions that live in memory. What people change stays until the server stops. */
export function createDemoPromotionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): PromotionSource {
  const demo = connection.market(market);

  const settle = (item: Promotion): Promotion => item;
  const table = demo.table<Promotion>(
    'promotion',
    promotionTitle,
    (start, chance) => makePromotions(start, chance).map(settle),
  );

  return demoSource<Promotion, PromotionDraft, Promotion>({
    label: 'promotion',
    table,
    select: selectPromotions,
    begin: (draft, id) => ({ status: 'draft', used: 0, ...draft, id }),
    settle,

    canBecome: canPromotionBecome,
  });
}

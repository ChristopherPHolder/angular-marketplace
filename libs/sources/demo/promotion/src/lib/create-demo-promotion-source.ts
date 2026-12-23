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
  currentPromotion,
  promotionTitle,
  selectPromotions,
} from '@marketplace/entities/promotion/model';

import { PromotionRecord, makePromotions } from './make-promotions';

/** Promotions that live in memory. What people change stays until the server stops. */
export function createDemoPromotionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): PromotionSource {
  const demo = connection.market(market);

  const settle = (item: PromotionRecord): Promotion => ({
    ...item,
    sellerName: item.sellerId
      ? demo.nameOf('seller', item.sellerId)
      : undefined,
  });
  const table = demo.table<Promotion>(
    'promotion',
    promotionTitle,
    (start, chance) => makePromotions(start, chance).map(settle),
  );

  const source = demoSource<Promotion, PromotionDraft, PromotionRecord>({
    label: 'promotion',
    table,
    select: selectPromotions,
    begin: (draft, id) => ({ status: 'draft', used: 0, ...draft, id }),
    settle,
    problem: ({ startsAt, endsAt }) =>
      Date.parse(endsAt) <= Date.parse(startsAt)
        ? 'It ends before it starts'
        : undefined,
    canBecome: canPromotionBecome,
  });

  /** Some started or ended since somebody last asked. */
  const catchUp = () =>
    table.all().forEach((item) => {
      const current = currentPromotion(item, demo.now());
      if (current !== item) table.put(current);
    });
  return {
    ...source,
    list(request) {
      catchUp();
      return source.list(request);
    },
    find(ids) {
      catchUp();
      return source.find(ids);
    },
    change(id, changes) {
      catchUp();
      return source.change(id, changes);
    },
  };
}

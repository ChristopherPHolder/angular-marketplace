import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { RateCardSource } from '@marketplace/entities/rate-card/contract';
import {
  RateCard,
  RateCardDraft,
  canRateCardBecome,
  rateCardTitle,
  selectRateCards,
  rateCardProblem,
} from '@marketplace/entities/rate-card/model';

import { RateCardRecord, makeRateCards } from './make-rate-cards';

/** Rate cards that live in memory. What people change stays until the server stops. */
export function createDemoRateCardSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): RateCardSource {
  const demo = connection.market(market);

  const settle = (item: RateCardRecord): RateCard => ({
    ...item,
    carrierName: demo.nameOf('carrier', item.carrierId),
  });
  const table = demo.table<RateCard>(
    'rate-card',
    rateCardTitle,
    (start, chance) => makeRateCards(start, chance).map(settle),
  );

  return demoSource<RateCard, RateCardDraft, RateCardRecord>({
    label: 'rate card',
    table,
    select: selectRateCards,
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,

    canBecome: canRateCardBecome,
    problem: (after) => rateCardProblem(after),
  });
}

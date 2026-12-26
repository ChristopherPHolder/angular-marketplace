import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  RATE_CARD_KIND,
  RateCard,
  RateCardDraft,
  rateCardProblem,
} from '@marketplace/entities/rate-card/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { RateCardRecord, makeRateCards } from './make-rate-cards';

/** Rate cards that live in memory. What people change stays until the server stops. */
export function createDemoRateCardSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<RateCard, RateCardDraft> {
  const demo = connection.market(market);

  const settle = (item: RateCardRecord): RateCard => ({
    ...item,
    carrierName: demo.nameOf('carrier', item.carrierId),
  });
  const table = demo.tableOf(RATE_CARD_KIND, makeRateCards, settle);

  return demoSource<RateCard, RateCardDraft, RateCardRecord>({
    kind: RATE_CARD_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,
    problem: (after) => rateCardProblem(after),
  });
}

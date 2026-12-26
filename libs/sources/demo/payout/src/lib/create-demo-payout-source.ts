import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Payout,
  PAYOUT_KIND,
  PayoutDraft,
} from '@marketplace/entities/payout/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { PayoutRecord, makePayouts } from './make-payouts';

/** What the marketplace keeps of every sale. */
const FEE = 0.06;

/** Payouts that live in memory. What people change stays until the server stops. */
export function createDemoPayoutSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Payout, PayoutDraft> {
  const demo = connection.market(market);

  const settle = (item: PayoutRecord): Payout => {
    const fees = demo.money(item.gross.amount * FEE);
    return {
      ...item,
      sellerName: demo.nameOf('seller', item.sellerId),
      fees,
      amount: demo.money(item.gross.amount - fees.amount),
    };
  };
  const table = demo.tableOf(PAYOUT_KIND, makePayouts, settle);

  return demoSource<Payout, PayoutDraft, PayoutRecord>({
    kind: PAYOUT_KIND,
    table,
    begin: (draft, id, now) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'scheduled',
        reference: `U-${2_000 + number}`,
        orders: 1,
        createdAt: now,
        ...draft,
        id,
      };
    },
    settle,
  });
}

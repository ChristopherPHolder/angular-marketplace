import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { PayoutSource } from '@marketplace/entities/payout/contract';
import {
  Payout,
  PayoutDraft,
  canPayoutBecome,
  payoutTitle,
  selectPayouts,
} from '@marketplace/entities/payout/model';

import { PayoutRecord, makePayouts } from './make-payouts';

/** What the marketplace keeps of every sale. */
const FEE = 0.06;

/** Payouts that live in memory. What people change stays until the server stops. */
export function createDemoPayoutSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): PayoutSource {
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
  const table = demo.table<Payout>('payout', payoutTitle, (start, chance) =>
    makePayouts(start, chance).map(settle),
  );

  return demoSource<Payout, PayoutDraft, PayoutRecord>({
    label: 'payout',
    table,
    select: selectPayouts,
    begin: (draft, id) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'scheduled',
        reference: `U-${2_000 + number}`,
        orders: 1,
        createdAt: demo.at(0),
        ...draft,
        id,
      };
    },
    settle,

    canBecome: canPayoutBecome,
  });
}

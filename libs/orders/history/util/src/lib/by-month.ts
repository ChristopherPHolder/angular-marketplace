import type { Order } from '@marketplace/entities/order/model';
import { groupBy } from '@marketplace/toolkit/collections';
import { Money, sumMoney } from '@marketplace/toolkit/money';

export interface OrderMonth {
  /** Such as `2026-03`. */
  readonly month: string;
  readonly orders: readonly Order[];
  /** What they cost together, without what was cancelled or sent back. */
  readonly spent: Money;
}

/** Orders under the month they were placed in. Both keep the order they came in. */
export function byMonth(orders: readonly Order[]): readonly OrderMonth[] {
  const months = groupBy(orders, ({ placedAt }) => placedAt.slice(0, 7));
  return [...months].map(([month, those]) => ({
    month,
    orders: those,
    spent: spentOn(those),
  }));
}

function spentOn(orders: readonly Order[]): Money {
  const { currency } = orders[0].total;
  const kept = orders.filter(
    ({ status, total }) =>
      status !== 'cancelled' &&
      status !== 'returned' &&
      total.currency === currency,
  );
  return sumMoney(
    kept.map(({ total }) => total),
    currency,
  );
}

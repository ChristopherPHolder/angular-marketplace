import type { Order } from '@marketplace/entities/order/model';

export interface SalesDay {
  /** `2026-05-04` */
  readonly day: string;
  readonly amount: number;
  readonly orders: number;
}

export interface SalesPeriod {
  readonly days: readonly SalesDay[];
  readonly amount: number;
  readonly orders: number;
  /** The same number of days before. */
  readonly before: { readonly amount: number; readonly orders: number };
  /** From −1 to anything. Nothing when there was nothing before. */
  readonly change?: number;
}

const DAY = 86_400_000;
const NEVER_PAID = ['placed', 'cancelled'];

const sumOf = (orders: readonly Order[]) => ({
  amount: orders.reduce((sum, { subtotal }) => sum + subtotal.amount, 0),
  orders: orders.length,
});

/** What came in on each of the last days, today included, and how that compares. */
export function salesOver(
  orders: readonly Order[],
  length: number,
  now: Date,
): SalesPeriod {
  const today = Date.parse(now.toISOString().slice(0, 10));
  const start = today - (length - 1) * DAY;
  const paid = orders.filter(({ status }) => !NEVER_PAID.includes(status));
  const within = (from: number, to: number) =>
    paid.filter(({ placedAt }) => {
      const time = Date.parse(placedAt);
      return time >= from && time < to;
    });
  const days = Array.from({ length }, (_, index) => {
    const from = start + index * DAY;
    return {
      day: new Date(from).toISOString().slice(0, 10),
      ...sumOf(within(from, from + DAY)),
    };
  });
  const sums = sumOf(within(start, today + DAY));
  const before = sumOf(within(start - length * DAY, start));
  return {
    days,
    ...sums,
    before,
    ...(before.amount && {
      change: (sums.amount - before.amount) / before.amount,
    }),
  };
}

/** Bars nobody can tell apart help nobody, so long periods come as weeks. */
export function inWeeks(days: readonly SalesDay[]): readonly SalesDay[] {
  // The last one is always whole, and ends today.
  const first = days.length % 7;
  const starts = [
    ...(first ? [0] : []),
    ...Array.from(
      { length: Math.floor(days.length / 7) },
      (_, index) => first + index * 7,
    ),
  ];
  return starts.map((start, index) => {
    const week = days.slice(start, starts[index + 1] ?? days.length);
    return {
      day: week[0].day,
      amount: week.reduce((sum, { amount }) => sum + amount, 0),
      orders: week.reduce((sum, { orders }) => sum + orders, 0),
    };
  });
}

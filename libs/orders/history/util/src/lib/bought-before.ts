import type { Order, OrderLine } from '@marketplace/entities/order/model';
import { groupBy } from '@marketplace/toolkit/collections';

/** Something somebody bought once or more often. */
export interface BoughtBefore {
  readonly listingId: string;
  /** As it was the last time: its name, its picture, what it cost and how many. */
  readonly last: OrderLine;
  readonly lastAt: string;
  readonly orders: number;
  readonly pieces: number;
  /** About how many days lie between two orders. Unknown after the first. */
  readonly everyDays?: number;
}

const DAY = 86_400_000;

/**
 * Everything in these orders once, with what is bought most often on top.
 * What was cancelled never counted, and what was sent back wasn’t liked.
 */
export function boughtBefore(
  orders: readonly Pick<Order, 'status' | 'placedAt' | 'lines'>[],
): readonly BoughtBefore[] {
  const lines = orders
    .filter(({ status }) => status !== 'cancelled' && status !== 'returned')
    .toSorted((a, b) => Date.parse(b.placedAt) - Date.parse(a.placedAt))
    .flatMap(({ lines, placedAt }) =>
      lines.map((line) => ({ line, placedAt })),
    );
  return [...groupBy(lines, ({ line }) => line.listingId)]
    .map(([listingId, times]): BoughtBefore => {
      const days = [...new Set(times.map(({ placedAt }) => placedAt))];
      return {
        listingId,
        last: times[0].line,
        lastAt: days[0],
        orders: days.length,
        pieces: times.reduce((sum, { line }) => sum + line.quantity, 0),
        everyDays: rhythmOf(days),
      };
    })
    .toSorted((a, b) => b.orders - a.orders);
}

/** It is about time: as many days went by as usual. */
export function isDueAgain(
  { lastAt, everyDays }: Pick<BoughtBefore, 'lastAt' | 'everyDays'>,
  now = new Date(),
): boolean {
  return (
    everyDays !== undefined &&
    now.getTime() - Date.parse(lastAt) >= everyDays * DAY
  );
}

/** @param moments the newest first */
function rhythmOf(moments: readonly string[]): number | undefined {
  if (moments.length < 2) return undefined;
  const between = Date.parse(moments[0]) - Date.parse(moments.at(-1) ?? '');
  return Math.max(1, Math.round(between / DAY / (moments.length - 1)));
}

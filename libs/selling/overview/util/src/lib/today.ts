import type { Order } from '@marketplace/entities/order/model';

const DAY = 86_400_000;
const NEVER_PAID: readonly Order['status'][] = ['placed', 'cancelled'];

export interface Today {
  readonly amount: number;
  readonly orders: number;
  /** What is usual until this hour, from the same weekday in the weeks before. */
  readonly usual?: number;
  /** The last one, today or before. */
  readonly latest?: Order;
}

/**
 * What came in today. Compared with the same weekday until the same hour, as no
 * morning looks good next to a whole day, and no Tuesday next to a Sunday.
 *
 * @param orders of the last weeks
 */
export function todayOf(orders: readonly Order[], now: Date, weeks = 4): Today {
  const paid = orders.filter(({ status }) => !NEVER_PAID.includes(status));
  const midnight = new Date(now);
  midnight.setHours(0, 0, 0, 0);
  const sumOf = (daysAgo: number) => {
    const from = midnight.getTime() - daysAgo * DAY;
    const to = now.getTime() - daysAgo * DAY;
    const some = paid.filter(({ placedAt }) => {
      const time = Date.parse(placedAt);
      return time >= from && time <= to;
    });
    return {
      amount: some.reduce((sum, { subtotal }) => sum + subtotal.amount, 0),
      orders: some.length,
    };
  };
  const before = Array.from({ length: weeks }, (_, week) =>
    sumOf((week + 1) * 7),
  );
  const usual = before.reduce((sum, { amount }) => sum + amount, 0) / weeks;
  const [latest] = paid.toSorted((one, other) =>
    other.placedAt.localeCompare(one.placedAt),
  );
  return {
    ...sumOf(0),
    ...(usual > 0 && { usual: Math.round(usual * 100) / 100 }),
    ...(latest && { latest }),
  };
}

/** In English, for the `text` pipe. */
export function greetingAt(now: Date): string {
  const hour = now.getHours();
  if (hour < 5) return 'Still up, {name}?';
  if (hour < 11) return 'Good morning, {name}';
  if (hour < 18) return 'Hello, {name}';
  return 'Good evening, {name}';
}

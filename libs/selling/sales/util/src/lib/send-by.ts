import type { Order } from '@marketplace/entities/order/model';

/** What we promise buyers: it leaves within two days, Sundays don’t count. */
const DAYS_TO_SEND = 2;
const DAY = 86_400_000;

/** Until when a sale has to leave. Nothing once it left, or while nobody paid. */
export function sendBy({
  status,
  placedAt,
}: Pick<Order, 'status' | 'placedAt'>): string | undefined {
  if (status !== 'paid' && status !== 'preparing') return undefined;
  const day = new Date(placedAt);
  for (let left = DAYS_TO_SEND; left > 0; ) {
    day.setTime(day.getTime() + DAY);
    if (day.getUTCDay() !== 0) left--;
  }
  return day.toISOString();
}

/** The most urgent first, and those without a day last. */
export function byUrgency(
  orders: readonly Order[],
): readonly { readonly order: Order; readonly by?: string }[] {
  return orders
    .map((order) => ({ order, by: sendBy(order) }))
    .toSorted(({ by: one = '9' }, { by: other = '9' }) =>
      one.localeCompare(other),
    );
}

export function isLate(by: string | undefined, now: Date): boolean {
  return by !== undefined && Date.parse(by) < now.getTime();
}

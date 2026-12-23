import type { Ticket } from '@marketplace/entities/ticket/model';
import { addDays, daysBetween, toDay } from '@marketplace/toolkit/dates';

export interface SalesDay {
  readonly day: string;
  /** Sold on this day. */
  readonly sold: number;
  /** Until the end of this day. */
  readonly total: number;
}

export interface SalesPace {
  readonly days: readonly SalesDay[];
  /** In the last seven days. */
  readonly lastWeek: number;
  /** When it is full if it goes on like this. Missing when nobody buys, or after the event. */
  readonly fullOn?: string;
}

const SOLD: readonly Ticket['status'][] = [
  'valid',
  'offered',
  'inside',
  'outside',
];
const WEEK = 7;

/** How quickly an event sells, day by day until today. */
export function salesPace(
  tickets: readonly Pick<Ticket, 'status' | 'bookedAt'>[],
  {
    capacity,
    startsAt,
  }: { readonly capacity: number; readonly startsAt: string },
  now: Date,
): SalesPace {
  const today = toDay(now);
  const booked = tickets
    .filter(({ status }) => SOLD.includes(status))
    .map(({ bookedAt }) => bookedAt.slice(0, 10))
    .filter((day) => day <= today)
    .sort();
  if (!booked.length) return { days: [], lastWeek: 0 };

  const perDay = new Map<string, number>();
  for (const day of booked) perDay.set(day, (perDay.get(day) ?? 0) + 1);
  const days: SalesDay[] = [];
  let total = 0;
  for (let day = booked[0]; day <= today; day = addDays(day, 1)) {
    const sold = perDay.get(day) ?? 0;
    total += sold;
    days.push({ day, sold, total });
  }
  const lastWeek = days.slice(-WEEK).reduce((sum, { sold }) => sum + sold, 0);
  const left = capacity - total;
  const fullOn =
    lastWeek && left > 0
      ? addDays(today, Math.ceil(left / (lastWeek / WEEK)))
      : undefined;
  return {
    days,
    lastWeek,
    ...(fullOn && daysBetween(fullOn, startsAt.slice(0, 10)) >= 0
      ? { fullOn }
      : {}),
  };
}

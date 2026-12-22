import type { Order } from '@marketplace/entities/order/model';
import { Day, addDays, daysBetween, toDay } from '@marketplace/toolkit/dates';

/** How long something can go back, counted from the day it arrived. */
export const DAYS_TO_RETURN = 30;

export type ReturnWindow =
  /** Until `lastDay`, which counts. */
  | { readonly state: 'open'; readonly lastDay: Day; readonly daysLeft: number }
  | { readonly state: 'over'; readonly lastDay: Day }
  /** Nobody can send back what isn’t here. */
  | { readonly state: 'not-here-yet' }
  /** It was called off, went back already, or was only ever a file. */
  | { readonly state: 'never' };

/** Whether an order can still go back. */
export function returnWindowOf(
  {
    status,
    deliveryMode,
    placedAt,
    expectedAt = placedAt,
  }: Pick<Order, 'status' | 'deliveryMode' | 'placedAt' | 'expectedAt'>,
  now = new Date(),
): ReturnWindow {
  if (
    status === 'cancelled' ||
    status === 'returned' ||
    deliveryMode === 'digital'
  ) {
    return { state: 'never' };
  }
  if (status !== 'delivered') return { state: 'not-here-yet' };
  const lastDay = addDays(toDay(new Date(expectedAt)), DAYS_TO_RETURN);
  const daysLeft = daysBetween(toDay(now), lastDay);
  return daysLeft < 0
    ? { state: 'over', lastDay }
    : { state: 'open', lastDay, daysLeft };
}

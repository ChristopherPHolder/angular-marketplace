import type { Order, OrderLine } from '@marketplace/entities/order/model';
import { addMonths, daysBetween } from '@marketplace/toolkit/dates';

/** Sellers answer for what breaks this long. */
const WARRANTY_MONTHS = 24;
const DAYS_IN_A_MONTH = 30.44;
const ENDS_SOON_DAYS = 92;

export type WarrantyState = 'soon' | 'covered' | 'over';

/** How long the seller still answers for one thing somebody bought. */
export interface Warranty {
  readonly orderId: string;
  readonly orderNumber: string;
  readonly sellerName: string;
  readonly line: OrderLine;
  /** The day it arrived. */
  readonly since: string;
  readonly until: string;
  readonly monthsLeft: number;
  readonly state: WarrantyState;
}

const daySince = ({ placedAt, expectedAt = placedAt }: Order) =>
  expectedAt.slice(0, 10);

/** Undefined for what never came, went back or has nothing to break. */
export function warrantyMonthsLeft(
  order: Order,
  now = new Date(),
): number | undefined {
  if (order.status === 'cancelled' || order.status === 'returned') {
    return undefined;
  }
  const until = addMonths(daySince(order), WARRANTY_MONTHS);
  const days = daysBetween(now.toISOString().slice(0, 10), until);
  return Math.max(0, Math.round(days / DAYS_IN_A_MONTH));
}

/** Thing by thing, what ends next first and what is over last. */
export function warrantiesOf(
  orders: readonly Order[],
  now = new Date(),
): readonly Warranty[] {
  const today = now.toISOString().slice(0, 10);
  return orders
    .filter(
      ({ status, deliveryMode }) =>
        status === 'delivered' && deliveryMode !== 'digital',
    )
    .flatMap((order) => {
      const since = daySince(order);
      const until = addMonths(since, WARRANTY_MONTHS);
      const days = daysBetween(today, until);
      const state: WarrantyState =
        days < 0 ? 'over' : days <= ENDS_SOON_DAYS ? 'soon' : 'covered';
      return order.lines.map((line) => ({
        orderId: order.id,
        orderNumber: order.number,
        sellerName: order.sellerName,
        line,
        since,
        until,
        monthsLeft: warrantyMonthsLeft(order, now) ?? 0,
        state,
      }));
    })
    .toSorted(
      (one, other) =>
        Number(one.state === 'over') - Number(other.state === 'over') ||
        one.until.localeCompare(other.until),
    );
}

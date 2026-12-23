import type { Order } from '@marketplace/entities/order/model';
import { Money } from '@marketplace/toolkit/money';

export interface SaleMoney {
  readonly goods: Money;
  /** The buyer pays it, and it goes to the carrier. */
  readonly delivery: Money;
  readonly total: Money;
  readonly tax: Money;
  /** What happens with it now. */
  readonly state: 'waiting' | 'held' | 'released' | 'back';
  /** When we stop holding it. Only known once it arrived. */
  readonly freeOn?: string;
}

/** Money stays with us until the buyer had time to look at it. */
const HELD_DAYS = 3;
const DAY = 86_400_000;

/** @param arrivedAt when it was delivered, as far as anybody knows */
export function saleMoneyOf(
  order: Order,
  { now, arrivedAt }: { readonly now: Date; readonly arrivedAt?: string },
): SaleMoney {
  const { subtotal: goods, delivery, total, tax, status } = order;
  const sums = { goods, delivery, total, tax };
  if (status === 'placed') return { ...sums, state: 'waiting' };
  if (status === 'cancelled' || status === 'returned')
    return { ...sums, state: 'back' };
  if (status !== 'delivered' || !arrivedAt) return { ...sums, state: 'held' };
  const free = Date.parse(arrivedAt) + HELD_DAYS * DAY;
  return {
    ...sums,
    state: free <= now.getTime() ? 'released' : 'held',
    freeOn: new Date(free).toISOString(),
  };
}

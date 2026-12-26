import { Money, sumMoney } from '@marketplace/toolkit/money';
import type { Order, OrderLine } from './order';
import { ORDER_KIND } from './order-kind';

const RETURN_DAYS = 30;

export function orderItemCount({ lines }: Pick<Order, 'lines'>): number {
  return lines.reduce((count, { quantity }) => count + quantity, 0);
}

export function orderSubtotal(
  lines: readonly OrderLine[],
  currency: string,
): Money {
  return sumMoney(
    lines.map(({ price, quantity }) => ({
      ...price,
      amount: price.amount * quantity,
    })),
    currency,
  );
}

/** Whether it counts as sold. What came back was sold as well. */
export function isSold({ status }: Pick<Order, 'status'>): boolean {
  return status !== 'placed' && status !== 'cancelled';
}

export function canCancelOrder(order: Order): boolean {
  return (
    ORDER_KIND.canBecome(order, 'cancelled') && order.status !== 'cancelled'
  );
}

/** Thirty days from when it was due, for what can be sent back. */
export function canReturnOrder(order: Order, now = new Date()): boolean {
  const since = Date.parse(order.expectedAt ?? order.placedAt);
  return (
    order.status === 'delivered' &&
    order.deliveryMode !== 'digital' &&
    now.getTime() - since <= RETURN_DAYS * 86_400_000
  );
}

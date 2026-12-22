import { Money, sumMoney } from '@marketplace/toolkit/money';
import type { Order, OrderLine } from './order';
import type { OrderStatus } from './order-options';

/** What to call one, in a list or a page title. */
export function orderTitle(order: Order): string {
  return order.number;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<OrderStatus, readonly OrderStatus[]>> = {
  placed: ['paid', 'cancelled'],
  paid: ['preparing', 'cancelled'],
  preparing: ['shipped', 'ready', 'cancelled'],
  ready: ['delivered', 'cancelled'],
  shipped: ['delivered'],
  delivered: ['returned'],
  returned: [],
  cancelled: [],
};

const OPEN: readonly OrderStatus[] = [
  'placed',
  'paid',
  'preparing',
  'ready',
  'shipped',
];

export function nextOrderStatuses({
  status,
}: Pick<Order, 'status'>): readonly OrderStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canOrderBecome(
  { status }: Pick<Order, 'status'>,
  next: OrderStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isOrderOpen({ status }: Pick<Order, 'status'>): boolean {
  return OPEN.includes(status);
}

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

export function canCancelOrder(order: Order): boolean {
  return canOrderBecome(order, 'cancelled') && order.status !== 'cancelled';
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

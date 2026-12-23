import type { NextStep } from '@marketplace/core/processes/util';
import type { Order, OrderStatus } from '@marketplace/entities/order/model';

/** What the seller can do now, in the words of somebody packing a parcel. */
export function saleSteps(
  { deliveryMode }: Pick<Order, 'deliveryMode'>,
  possible: readonly OrderStatus[],
): readonly NextStep<OrderStatus>[] {
  const isPickup = deliveryMode === 'pickup';
  const steps: readonly NextStep<OrderStatus>[] = [
    { value: 'preparing', label: 'Start packing' },
    isPickup
      ? { value: 'ready', label: 'It can be picked up' }
      : { value: 'shipped', label: 'It is on its way' },
    { value: 'cancelled', label: 'Cancel the sale', isFinal: true },
  ];
  return steps.filter(({ value }) => possible.includes(value));
}

/** The usual way of a sale, which has no parcel when somebody picks it up. */
export function saleWay({
  deliveryMode,
}: Pick<Order, 'deliveryMode'>): readonly OrderStatus[] {
  return [
    'placed',
    'paid',
    'preparing',
    deliveryMode === 'pickup' ? 'ready' : 'shipped',
    'delivered',
  ];
}

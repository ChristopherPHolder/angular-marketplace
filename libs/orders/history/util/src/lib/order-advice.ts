import { Order, canReturnOrder } from '@marketplace/entities/order/model';

/** What the buyer of an order would do next. */
export type OrderStep = 'pay' | 'track' | 'confirm' | 'send-back' | 'again';

export interface OrderAdvice {
  /** In English, for the `text` pipe. */
  readonly text: string;
  readonly values?: Readonly<Record<string, string>>;
  /** The most useful thing to do. Nothing while somebody else is busy with it. */
  readonly step?: OrderStep;
}

/** What happens now with something that was bought, and what its buyer can do about it. */
export function adviceFor(order: Order, now = new Date()): OrderAdvice {
  switch (order.status) {
    case 'placed':
      return { text: 'Pay it, and the seller starts right away.', step: 'pay' };
    case 'paid':
      return { text: 'The seller has your order and packs it now.' };
    case 'preparing':
      return order.deliveryMode === 'pickup'
        ? { text: 'The seller tells you when you can pick it up.' }
        : { text: 'It is nearly ready to leave.' };
    case 'ready':
      return {
        text: 'You can pick it up. Say number {number} when you get there.',
        values: { number: order.number },
        step: 'confirm',
      };
    case 'shipped':
      return isLate(order, now)
        ? {
            text: 'It should be here by now. See where it is, or tell us that it is missing.',
            step: 'track',
          }
        : {
            text: 'It is on the road. Somebody should be at home.',
            step: 'track',
          };
    case 'delivered':
      return canReturnOrder(order, now)
        ? {
            text: 'Have a good look at it. You have 30 days to send it back.',
            step: 'send-back',
          }
        : {
            text: 'It is yours. The time to send it back is over.',
            step: 'again',
          };
    case 'returned':
      return { text: 'The seller has it back. Your money follows.' };
    case 'cancelled':
      return {
        text: 'It won’t come, and you don’t pay for it.',
        step: 'again',
      };
  }
}

/** It is a day later than what the seller promised, and still on its way. */
export function isLate(
  { status, expectedAt }: Pick<Order, 'status' | 'expectedAt'>,
  now = new Date(),
): boolean {
  return (
    status === 'shipped' &&
    expectedAt !== undefined &&
    now.getTime() - Date.parse(expectedAt) > 86_400_000
  );
}

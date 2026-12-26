import { Effect } from 'effect';
import type { Order } from '@marketplace/entities/order/model';
import type { Payment } from '@marketplace/entities/payment/model';
import {
  OrderPaymentWish,
  labelOf,
  waysToPayNow,
} from '@marketplace/purchase/checkout/util';
import { Conflict, Invalid } from '@marketplace/server/http';
import type { AreaMarket } from '@marketplace/server/plugins';
import type { SignedIn } from '@marketplace/server/session';

/**
 * Pays an order that waits for its money, such as when somebody doesn't want to
 * go to their bank after all. The payment that waited is the one that is made.
 */
export const payOrder = Effect.fn('payOrder')(function* (
  { data, configuration }: AreaMarket,
  buyer: SignedIn,
  { orderId, method }: OrderPaymentWish,
) {
  const { selling } = yield* configuration;
  const methodText = labelOf(method);
  const ways = waysToPayNow(selling?.checkout);
  if (!ways.some(({ value }) => value === methodText)) {
    return yield* new Invalid({ message: 'This market has no such payment' });
  }
  const [order] = (yield* data.find('order', [
    orderId,
  ])) as unknown as readonly Order[];
  if (order?.buyerId !== buyer.user.id || order.status !== 'placed') {
    return yield* new Conflict({
      message: 'This order can’t be paid any more',
    });
  }
  const payments = (yield* data.all('payment', {
    filters: { orderId },
  })) as unknown as readonly Payment[];
  const waiting = payments.find(({ status }) => status === 'pending');
  const made = { method, methodText, status: 'paid' };
  yield* waiting
    ? data.change('payment', waiting.id, made, buyer)
    : data.create(
        'payment',
        {
          ...made,
          orderId,
          payerId: buyer.user.id,
          purpose: 'order',
          amount: order.total,
        },
        buyer,
      );
  const paid = yield* data.change('order', orderId, { status: 'paid' }, buyer);
  return paid as unknown as Order;
});

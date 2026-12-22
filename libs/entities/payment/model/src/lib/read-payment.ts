import type { Payment } from './payment';
import {
  PAYMENT_METHOD_OPTIONS,
  PAYMENT_PURPOSE_OPTIONS,
  PAYMENT_STATUSES,
} from './payment-options';
import { moment, money, number, object, oneOf, text } from './readers';

const read = object<Payment>(
  {
    id: text,
    status: oneOf(PAYMENT_STATUSES),
    reference: text,
    payerId: text,
    payerName: text,
    purpose: oneOf(PAYMENT_PURPOSE_OPTIONS),
    amount: money,
    method: oneOf(PAYMENT_METHOD_OPTIONS),
    methodText: text,
    risk: number,
    createdAt: moment,
  },
  {
    orderId: text,
    orderName: text,
    refunded: money,
    settledAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readPayment(value: unknown): Payment | undefined {
  return read(value);
}

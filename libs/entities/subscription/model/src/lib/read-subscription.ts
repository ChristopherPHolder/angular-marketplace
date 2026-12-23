import type { Subscription } from './subscription';
import {
  SUBSCRIPTION_PERIOD_OPTIONS,
  SUBSCRIPTION_STATUSES,
} from './subscription-options';
import { moment, money, number, object, oneOf, text } from './readers';

const read = object<Subscription>(
  {
    id: text,
    status: oneOf(SUBSCRIPTION_STATUSES),
    planId: text,
    planName: text,
    userId: text,
    userName: text,
    price: money,
    period: oneOf(SUBSCRIPTION_PERIOD_OPTIONS),
    quantity: number,
    nextAt: moment,
    startedAt: moment,
    payments: number,
  },
  {},
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readSubscription(value: unknown): Subscription | undefined {
  return read(value);
}

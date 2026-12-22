import type { Payout } from './payout';
import { PAYOUT_SPEED_OPTIONS, PAYOUT_STATUSES } from './payout-options';
import { moment, money, number, object, oneOf, text } from './readers';

const read = object<Payout>(
  {
    id: text,
    status: oneOf(PAYOUT_STATUSES),
    reference: text,
    sellerId: text,
    sellerName: text,
    gross: money,
    fees: money,
    amount: money,
    orders: number,
    accountText: text,
    speed: oneOf(PAYOUT_SPEED_OPTIONS),
    from: moment,
    to: moment,
    createdAt: moment,
  },
  {
    arrivesAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readPayout(value: unknown): Payout | undefined {
  return read(value);
}

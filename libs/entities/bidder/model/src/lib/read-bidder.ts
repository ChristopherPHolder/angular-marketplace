import type { Bidder } from './bidder';
import { BIDDER_STATUSES, BIDDER_WAY_OPTIONS } from './bidder-options';
import { flag, moment, money, number, object, oneOf, text } from './readers';

const read = object<Bidder>(
  {
    id: text,
    status: oneOf(BIDDER_STATUSES),
    paddle: text,
    userId: text,
    userName: text,
    saleId: text,
    saleName: text,
    way: oneOf(BIDDER_WAY_OPTIONS),
    depositPaid: flag,
    bids: number,
    won: number,
    registeredAt: moment,
  },
  {
    limit: money,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readBidder(value: unknown): Bidder | undefined {
  return read(value);
}

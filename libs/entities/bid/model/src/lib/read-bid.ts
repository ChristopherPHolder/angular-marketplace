import type { Bid } from './bid';
import { BID_STATUSES } from './bid-options';
import { flag, moment, money, number, object, oneOf, text } from './readers';

const read = object<Bid>(
  {
    id: text,
    status: oneOf(BID_STATUSES),
    listingId: text,
    listingName: text,
    bidderId: text,
    bidderName: text,
    amount: money,
    automatic: flag,
    position: number,
    placedAt: moment,
    endsAt: moment,
  },
  {
    maximum: money,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readBid(value: unknown): Bid | undefined {
  return read(value);
}

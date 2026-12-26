import type { Picture } from '@marketplace/core/media/util';
import { BID_KIND, Bid } from '@marketplace/entities/bid/model';
import type { Listing } from '@marketplace/entities/listing/model';
import type { Money } from '@marketplace/toolkit/money';

/** One thing somebody bid on, however often they did. */
export interface MyLot {
  readonly listingId: string;
  readonly name: string;
  readonly picture?: Picture;
  /** The one that counts: what they won with, or their highest. */
  readonly bid: Bid;
  /** Where the bidding stands. */
  readonly current: Money;
}

export interface MyLots {
  /** Won, and somebody else gets it unless they pay. */
  readonly toPay: readonly MyLot[];
  /** Those that end first come first. */
  readonly running: readonly MyLot[];
  /** The newest first. */
  readonly over: readonly MyLot[];
}

/** An auction can start again. Then what is going on now counts, and not how it once ended. */
const COUNTS = ['won', 'leading', 'outbid', 'paid', 'lost'];

const countsMore = (one: Bid, other: Bid): number =>
  COUNTS.indexOf(one.status) - COUNTS.indexOf(other.status) ||
  other.amount.amount - one.amount.amount;

/** Everything somebody bid on, by what they can do about it. */
export function myLots(
  bids: readonly Bid[],
  listings: readonly Listing[],
): MyLots {
  const byLot = new Map<string, Bid>();
  const counting = bids.filter(({ status }) => COUNTS.includes(status));
  for (const bid of counting.toSorted(countsMore)) {
    if (!byLot.has(bid.listingId)) byLot.set(bid.listingId, bid);
  }
  const lots = [...byLot.values()]
    .map((bid): MyLot => {
      const listing = listings.find(({ id }) => id === bid.listingId);
      return {
        listingId: bid.listingId,
        name: bid.listingName,
        picture: listing?.pictures[0],
        bid,
        current: listing?.price ?? bid.amount,
      };
    })
    .toSorted((one, other) => one.bid.endsAt.localeCompare(other.bid.endsAt));
  return {
    toPay: lots.filter(({ bid }) => bid.status === 'won'),
    running: lots.filter(({ bid }) => BID_KIND.isOpen(bid)),
    over: lots
      .filter(({ bid }) => bid.status === 'paid' || bid.status === 'lost')
      .toReversed(),
  };
}

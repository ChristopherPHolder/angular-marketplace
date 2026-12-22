import type { Money } from '@marketplace/toolkit/money';
import type { Bid } from './bid';
import type { BidStatus } from './bid-options';

/** What to call one, in a list or a page title. */
export function bidTitle(bid: Bid): string {
  return bid.listingName;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<BidStatus, readonly BidStatus[]>> = {
  leading: ['outbid', 'won', 'withdrawn'],
  outbid: ['lost', 'withdrawn'],
  won: [],
  lost: [],
  withdrawn: [],
};

const OPEN: readonly BidStatus[] = ['leading', 'outbid'];

export function nextBidStatuses({
  status,
}: Pick<Bid, 'status'>): readonly BidStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canBidBecome(
  { status }: Pick<Bid, 'status'>,
  next: BidStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isBidOpen({ status }: Pick<Bid, 'status'>): boolean {
  return OPEN.includes(status);
}

/** The first of two equal ones wins. */
export function highestBid(bids: readonly Bid[]): Bid | undefined {
  return bids
    .filter(({ status }) => status !== 'withdrawn')
    .reduce<Bid | undefined>((best, bid) => {
      if (!best) return bid;
      const more = bid.amount.amount - best.amount.amount;
      return more > 0 || (more === 0 && bid.placedAt < best.placedAt)
        ? bid
        : best;
    }, undefined);
}

/** At least five percent more, in steps that are easy to say. */
export function lowestNextBid(current: Money): Money {
  const step = current.amount < 100 ? 1 : current.amount < 1000 ? 10 : 100;
  const amount = Math.ceil((current.amount * 1.05) / step) * step;
  return {
    amount: Math.max(amount, current.amount + step),
    currency: current.currency,
  };
}

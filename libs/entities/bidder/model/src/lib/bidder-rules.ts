import type { Money } from '@marketplace/toolkit/money';
import type { Bidder } from './bidder';
import type { BidderStatus } from './bidder-options';

/** What to call one, in a list or a page title. */
export function bidderTitle(bidder: Bidder): string {
  return bidder.paddle;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<BidderStatus, readonly BidderStatus[]>> = {
  registered: ['approved', 'refused'],
  approved: ['blocked'],
  refused: ['approved'],
  blocked: ['approved'],
};

const OPEN: readonly BidderStatus[] = ['registered', 'approved'];

export function nextBidderStatuses({
  status,
}: Pick<Bidder, 'status'>): readonly BidderStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canBidderBecome(
  { status }: Pick<Bidder, 'status'>,
  next: BidderStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isBidderOpen({ status }: Pick<Bidder, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Whether they may bid this much. */
export function mayBid(
  { status, limit }: Pick<Bidder, 'status' | 'limit'>,
  amount: Money,
): boolean {
  return status === 'approved' && (!limit || amount.amount <= limit.amount);
}

export function bidderProblem({ limit }: Bidder): string | undefined {
  return limit && limit.amount <= 0
    ? 'A limit has to be more than nothing'
    : undefined;
}

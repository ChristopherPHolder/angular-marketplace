import type { Money } from '@marketplace/toolkit/money';
import type { BidStatus } from './bid-options';

/** One bid, whichever source it comes from. */
export interface Bid {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: BidStatus;
  readonly listingId: string;
  readonly listingName: string;
  readonly bidderId: string;
  readonly bidderName: string;
  readonly amount: Money;
  readonly maximum?: Money;
  readonly automatic: boolean;
  readonly position: number;
  readonly placedAt: string;
  readonly endsAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type BidDraft = Omit<
  Bid,
  | 'id'
  | 'listingName'
  | 'bidderName'
  | 'automatic'
  | 'position'
  | 'placedAt'
  | 'endsAt'
  | 'status'
> & {
  /** Without it, a new one starts as `leading`. */
  readonly status?: BidStatus;
};

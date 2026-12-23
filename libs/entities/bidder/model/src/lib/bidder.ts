import type { Money } from '@marketplace/toolkit/money';
import type { BidderStatus, BidderWay } from './bidder-options';

/** One bidder, whichever source it comes from. */
export interface Bidder {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: BidderStatus;
  readonly paddle: string;
  readonly userId: string;
  readonly userName: string;
  readonly saleId: string;
  readonly saleName: string;
  readonly way: BidderWay;
  readonly limit?: Money;
  readonly depositPaid: boolean;
  readonly bids: number;
  readonly won: number;
  readonly registeredAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type BidderDraft = Omit<
  Bidder,
  'id' | 'userName' | 'saleName' | 'bids' | 'won' | 'registeredAt' | 'status'
> & {
  /** Without it, a new one starts as `registered`. */
  readonly status?: BidderStatus;
};

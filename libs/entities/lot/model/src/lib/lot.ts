import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { LotStatus } from './lot-options';

/** One lot, whichever source it comes from. */
export interface Lot {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: LotStatus;
  readonly number: number;
  readonly title: string;
  readonly description: string;
  readonly picture?: Picture;
  readonly saleId: string;
  readonly saleName: string;
  readonly listingId?: string;
  readonly listingName?: string;
  readonly estimate: Money;
  readonly startingPrice: Money;
  readonly reserve?: Money;
  readonly highest?: Money;
  readonly bids: number;
  readonly closesAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type LotDraft = Omit<
  Lot,
  'id' | 'saleName' | 'listingName' | 'highest' | 'bids' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: LotStatus;
};

import type { Money } from '@marketplace/toolkit/money';
import type { RentalStatus } from './rental-options';

/** One rental, whichever source it comes from. */
export interface Rental {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: RentalStatus;
  readonly assetId: string;
  readonly assetName: string;
  readonly userId: string;
  readonly userName: string;
  readonly from: string;
  readonly until: string;
  readonly price: Money;
  readonly deposit: Money;
  readonly returnedAt?: string;
  readonly damage?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type RentalDraft = Omit<
  Rental,
  'id' | 'assetName' | 'userName' | 'status'
> & {
  /** Without it, a new one starts as `reserved`. */
  readonly status?: RentalStatus;
};

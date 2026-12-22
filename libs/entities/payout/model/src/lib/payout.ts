import type { Money } from '@marketplace/toolkit/money';
import type { PayoutSpeed, PayoutStatus } from './payout-options';

/** One payout, whichever source it comes from. */
export interface Payout {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: PayoutStatus;
  readonly reference: string;
  readonly sellerId: string;
  readonly sellerName: string;
  readonly gross: Money;
  readonly fees: Money;
  readonly amount: Money;
  readonly orders: number;
  readonly accountText: string;
  readonly speed: PayoutSpeed;
  readonly from: string;
  readonly to: string;
  readonly createdAt: string;
  readonly arrivesAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type PayoutDraft = Omit<
  Payout,
  | 'id'
  | 'reference'
  | 'sellerName'
  | 'fees'
  | 'amount'
  | 'orders'
  | 'createdAt'
  | 'status'
> & {
  /** Without it, a new one starts as `scheduled`. */
  readonly status?: PayoutStatus;
};

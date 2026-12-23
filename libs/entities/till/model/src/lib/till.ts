import type { Money } from '@marketplace/toolkit/money';
import type { TillStatus } from './till-options';

/** One till, whichever source it comes from. */
export interface Till {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: TillStatus;
  readonly name: string;
  readonly storeId: string;
  readonly storeName: string;
  readonly userId?: string;
  readonly userName?: string;
  readonly float: Money;
  readonly expected: Money;
  readonly counted?: Money;
  readonly sales: number;
  readonly openedAt?: string;
  readonly note?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type TillDraft = Omit<
  Till,
  'id' | 'storeName' | 'userName' | 'sales' | 'status'
> & {
  /** Without it, a new one starts as `closed`. */
  readonly status?: TillStatus;
};

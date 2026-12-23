import type { Money } from '@marketplace/toolkit/money';
import type { PriceListStatus } from './price-list-options';

export interface PriceListEntry {
  readonly product: string;
  readonly price: Money;
  readonly from: number;
}

/** One price list, whichever source it comes from. */
export interface PriceList {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: PriceListStatus;
  readonly name: string;
  readonly companyId?: string;
  readonly companyName?: string;
  /** From 0 to 100. */
  readonly discount: number;
  readonly validFrom: string;
  readonly validUntil?: string;
  readonly entries: readonly PriceListEntry[];
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type PriceListDraft = Omit<
  PriceList,
  'id' | 'companyName' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: PriceListStatus;
};

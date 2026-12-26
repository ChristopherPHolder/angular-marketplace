import type { Money } from '@marketplace/toolkit/money';
import type { PricePer } from './price-options';

/** One price, whichever source it comes from. */
export interface Price {
  /** With its source: `demo:12`. */
  readonly id: string;

  readonly amount: Money;
  readonly before?: Money;
  readonly per: PricePer;
  readonly note: string;
  /** From 0 to 100. */
  readonly taxRate?: number;
  readonly taxIncluded: boolean;
  readonly negotiable: boolean;
  /** Nobody said a price. People have to ask, so the amount means nothing. */
  readonly onRequest?: boolean;
  readonly validUntil?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type PriceDraft = Omit<Price, 'id'>;

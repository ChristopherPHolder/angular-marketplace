import type { Money } from '@marketplace/toolkit/money';
import type { QuoteKind, QuoteStatus } from './quote-options';

/** One quote, whichever source it comes from. */
export interface Quote {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: QuoteStatus;
  readonly title: string;
  readonly provider: string;
  readonly kind: QuoteKind;
  readonly customerId: string;
  readonly customerName: string;
  readonly listingId?: string;
  readonly listingName?: string;
  readonly total: Money;
  readonly monthly?: Money;
  /** From 0 to 100. */
  readonly interest?: number;
  /** In months. */
  readonly months?: number;
  readonly includes: readonly string[];
  readonly conditions?: string;
  readonly createdAt: string;
  readonly validUntil: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type QuoteDraft = Omit<
  Quote,
  'id' | 'customerName' | 'listingName' | 'createdAt' | 'status'
> & {
  /** Without it, a new one starts as `requested`. */
  readonly status?: QuoteStatus;
};

import type { Money } from '@marketplace/toolkit/money';
import type { CoverStatus } from './cover-options';

/** One cover, whichever source it comes from. */
export interface Cover {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: CoverStatus;
  readonly product: string;
  readonly userId: string;
  readonly userName: string;
  readonly listingId?: string;
  readonly listingName?: string;
  readonly premium: Money;
  readonly insured: Money;
  readonly excess: Money;
  readonly startsAt: string;
  readonly endsAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type CoverDraft = Omit<
  Cover,
  'id' | 'userName' | 'listingName' | 'status'
> & {
  /** Without it, a new one starts as `quoted`. */
  readonly status?: CoverStatus;
};

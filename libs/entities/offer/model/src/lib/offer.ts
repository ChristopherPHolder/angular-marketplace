import type { Money } from '@marketplace/toolkit/money';
import type { OfferStatus } from './offer-options';

/** One offer, whichever source it comes from. */
export interface Offer {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: OfferStatus;
  readonly listingId: string;
  readonly listingName: string;
  readonly buyerId: string;
  readonly buyerName: string;
  readonly sellerId: string;
  readonly sellerName: string;
  readonly amount: Money;
  readonly askingPrice: Money;
  readonly counterAmount?: Money;
  readonly message?: string;
  readonly madeAt: string;
  readonly expiresAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type OfferDraft = Omit<
  Offer,
  | 'id'
  | 'listingName'
  | 'buyerName'
  | 'sellerName'
  | 'askingPrice'
  | 'madeAt'
  | 'status'
> & {
  /** Without it, a new one starts as `open`. */
  readonly status?: OfferStatus;
};

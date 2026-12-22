import type { Offer } from './offer';
import { OFFER_STATUSES } from './offer-options';
import { moment, money, object, oneOf, text } from './readers';

const read = object<Offer>(
  {
    id: text,
    status: oneOf(OFFER_STATUSES),
    listingId: text,
    listingName: text,
    buyerId: text,
    buyerName: text,
    sellerId: text,
    sellerName: text,
    amount: money,
    askingPrice: money,
    madeAt: moment,
    expiresAt: moment,
  },
  {
    counterAmount: money,
    message: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readOffer(value: unknown): Offer | undefined {
  return read(value);
}

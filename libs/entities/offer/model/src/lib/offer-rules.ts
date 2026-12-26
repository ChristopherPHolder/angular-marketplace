import type { Money } from '@marketplace/toolkit/money';
import type { Offer } from './offer';
import type { OfferStatus } from './offer-options';
import { OFFER_KIND } from './offer-kind';

/** What the seller asked for instead counts from then on. */
const COUNTERED: readonly OfferStatus[] = ['countered', 'accepted', 'paid'];

/** What it costs whoever takes it, or took it: the counter-offer, if there is one. */
export function amountOnTheTable({
  status,
  amount,
  counterAmount,
}: Offer): Money {
  return COUNTERED.includes(status) && counterAmount ? counterAmount : amount;
}

/** In percent. Zero when it is as much as asked, or more. */
export function belowAskingPrice({
  amount,
  askingPrice,
}: Pick<Offer, 'amount' | 'askingPrice'>): number {
  if (askingPrice.amount <= 0) return 0;
  return Math.max(
    0,
    Math.round((1 - amount.amount / askingPrice.amount) * 100),
  );
}

export function isOfferTooLate(offer: Offer, now = new Date()): boolean {
  return (
    OFFER_KIND.isOpen(offer) && Date.parse(offer.expiresAt) < now.getTime()
  );
}

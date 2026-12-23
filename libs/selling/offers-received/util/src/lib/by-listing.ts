import { Offer, isOfferTooLate } from '@marketplace/entities/offer/model';

export interface OffersOnListing {
  readonly listingId: string;
  readonly name: string;
  /** The highest first. */
  readonly offers: readonly Offer[];
  /** The next one that runs out. */
  readonly answerBy?: string;
}

/** Whoever sells one thing compares what people offer for it, and not single offers. */
export function byListing(
  offers: readonly Offer[],
): readonly OffersOnListing[] {
  const groups = new Map<string, Offer[]>();
  for (const offer of offers) {
    const known = groups.get(offer.listingId);
    if (known) known.push(offer);
    else groups.set(offer.listingId, [offer]);
  }
  return [...groups.values()]
    .map((group) => ({
      listingId: group[0].listingId,
      name: group[0].listingName,
      offers: group.toSorted(
        (one, other) => other.amount.amount - one.amount.amount,
      ),
      answerBy: group
        .filter((offer) => offer.status === 'open' && !isOfferTooLate(offer))
        .map(({ expiresAt }) => expiresAt)
        .toSorted()
        .at(0),
    }))
    .toSorted(({ answerBy: one = '9' }, { answerBy: other = '9' }) =>
      one.localeCompare(other),
    );
}

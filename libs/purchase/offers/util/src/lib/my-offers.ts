import type { Picture } from '@marketplace/core/media/util';
import type { Listing } from '@marketplace/entities/listing/model';
import { type Offer, isOfferTooLate } from '@marketplace/entities/offer/model';

/** One offer somebody made, with the picture of what it is for. */
export interface MyOffer {
  readonly offer: Offer;
  readonly picture?: Picture;
}

export interface MyOffers {
  /** The seller wants a little more. Nothing happens until somebody answers. */
  readonly answered: readonly MyOffer[];
  /** They said yes, and somebody else gets it unless this is paid. */
  readonly agreed: readonly MyOffer[];
  readonly waiting: readonly MyOffer[];
  /** The newest first. */
  readonly over: readonly MyOffer[];
}

const byEnd = ({ offer: one }: MyOffer, { offer: other }: MyOffer) =>
  one.expiresAt.localeCompare(other.expiresAt);

/** All of them by what somebody can do now, those that run out first at the top. */
export function myOffers(
  offers: readonly Offer[],
  listings: readonly Listing[],
  now = new Date(),
): MyOffers {
  const pictures = new Map(
    listings.map(({ id, pictures: [first] }) => [id, first]),
  );
  const all = offers.map(
    (offer): MyOffer => ({ offer, picture: pictures.get(offer.listingId) }),
  );
  const running = all
    .filter(({ offer }) => !isOfferTooLate(offer, now))
    .toSorted(byEnd);
  const [answered, agreed, waiting] = (
    ['countered', 'accepted', 'open'] as const
  ).map((status) => running.filter(({ offer }) => offer.status === status));
  const isRunning = new Set([...answered, ...agreed, ...waiting]);
  return {
    answered,
    agreed,
    waiting,
    over: all
      .filter((one) => !isRunning.has(one))
      .toSorted(({ offer: one }, { offer: other }) =>
        other.madeAt.localeCompare(one.madeAt),
      ),
  };
}

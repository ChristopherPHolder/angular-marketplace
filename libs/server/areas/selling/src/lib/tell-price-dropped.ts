import { Effect } from 'effect';
import type { Listing } from '@marketplace/entities/listing/model';
import { Offer, OFFER_KIND } from '@marketplace/entities/offer/model';
import type { AreaMarket, MarketChange } from '@marketplace/server/plugins';

/** Whoever made an offer wants to know that it costs less now. Maybe less than they offered. */
export const tellPriceDropped = Effect.fn('tellPriceDropped')(function* (
  { kind, item, before }: MarketChange,
  { data, people }: AreaMarket,
) {
  if (kind !== 'listing' || !before) return;
  const now = item as unknown as Listing;
  const { price } = before as unknown as Listing;
  if (now.status !== 'live' || now.price.amount >= price.amount) return;
  const offers = (yield* data.all('offer', {
    filters: { listingId: now.id },
  })) as unknown as readonly Offer[];
  const buyers = new Set(
    offers.filter(OFFER_KIND.isOpen).map(({ buyerId }) => buyerId),
  );
  for (const buyerId of buyers)
    yield* people.tell(buyerId, {
      topic: 'listing.price-dropped',
      text: 'It costs less now: {title}',
      values: { title: now.title },
      link: `listing/details/${now.id}`,
    });
});

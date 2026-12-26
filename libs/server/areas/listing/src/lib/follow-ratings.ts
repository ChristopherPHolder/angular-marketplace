import { Effect } from 'effect';
import type { Listing } from '@marketplace/entities/listing/model';
import type { Review } from '@marketplace/entities/review/model';
import { summaryOf } from '@marketplace/listing/reviews/util';
import type { AreaMarket, MarketChange } from '@marketplace/server/plugins';

/** Every card shows the stars of a listing, so they follow what people write. */
export const followRatings = Effect.fn('followRatings')(function* (
  { kind, item, before }: MarketChange,
  market: AreaMarket,
) {
  if (kind !== 'review') return;
  const review = item as unknown as Review;
  const was = before as unknown as Review | undefined;
  if (review.status === was?.status && review.rating === was.rating) return;
  yield* rateListing(market, review.listingId);
});

/** @param without one that is about to go */
export const rateListing = Effect.fnUntraced(function* (
  { data }: AreaMarket,
  listingId: string,
  without?: string,
) {
  const [found] = yield* data.find('listing', [listingId]);
  if (!found) return;
  const listing = found as unknown as Listing;
  const reviews = (yield* publishedReviews(data, listingId)).filter(
    ({ id }) => id !== without,
  );
  const { average, total } = summaryOf(reviews);
  if (listing.rating === average && listing.reviews === total) return;
  yield* data.change(
    'listing',
    listingId,
    { rating: average, reviews: total },
    {},
  );
});

/** What everybody reads, about one listing or about all of them. */
export const publishedReviews = (
  data: AreaMarket['data'],
  listingId?: string,
): Effect.Effect<readonly Review[]> =>
  data.all('review', {
    filters: { status: 'published', ...(listingId && { listingId }) },
  }) as unknown as Effect.Effect<readonly Review[]>;

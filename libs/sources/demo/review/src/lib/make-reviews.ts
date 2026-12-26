import type { DemoStart } from '@marketplace/sources/demo/connection';
import type { Review } from '@marketplace/entities/review/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ReviewRecord = Omit<
  Review,
  'authorName' | 'listingName' | 'sellerName'
>;

/** Reviews on the first day, the same ones every time the server starts. */
export const makeReviews = ({ world }: DemoStart): readonly ReviewRecord[] =>
  world.reviews.map(({ listing, stars, ...review }) => ({
    ...review,
    rating: stars,
    listingId: listing.id,
    sellerId: listing.sellerId,
  }));

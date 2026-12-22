import { Review } from '@marketplace/entities/review/model';

/** All reviews in a few numbers. */
export interface RatingSummaryOfReviews {
  /** With one digit, such as 4.3. */
  readonly average: number;
  readonly total: number;
  /** From five stars down to one. */
  readonly rows: readonly { readonly stars: number; readonly count: number }[];
}

export function summarizeRatings(
  reviews: readonly Pick<Review, 'rating'>[],
): RatingSummaryOfReviews {
  const sum = reviews.reduce((sum, { rating }) => sum + rating, 0);
  return {
    average: reviews.length ? Math.round((sum / reviews.length) * 10) / 10 : 0,
    total: reviews.length,
    rows: [5, 4, 3, 2, 1].map((stars) => ({
      stars,
      count: reviews.filter(({ rating }) => Math.round(rating) === stars)
        .length,
    })),
  };
}

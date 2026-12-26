import type { Review } from './review';

/** With one decimal, or `undefined` without reviews. */
export function averageRating(
  reviews: readonly Pick<Review, 'rating'>[],
): number | undefined {
  if (!reviews.length) return undefined;
  const sum = reviews.reduce((all, { rating }) => all + rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

/** How often each number of stars was given, five stars first. */
export function ratingCounts(
  reviews: readonly Pick<Review, 'rating'>[],
): readonly { readonly stars: number; readonly count: number }[] {
  return [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter(({ rating }) => Math.round(rating) === stars).length,
  }));
}

import { Review } from '@marketplace/entities/review/model';

/** All reviews in a few numbers. */
export interface RatingSummaryOfReviews {
  /** With one digit, such as 4.3. */
  readonly average: number;
  readonly total: number;
  /** From five stars down to one. */
  readonly rows: readonly { readonly stars: number; readonly count: number }[];
}

export interface RatingSummaryOfTopic {
  readonly name: string;
  readonly average: number;
  readonly count: number;
}

type Rated = Pick<Review, 'rating' | 'text'>;

const averageOf = (reviews: readonly Rated[]) =>
  reviews.length
    ? Math.round(
        (reviews.reduce((sum, { rating }) => sum + rating, 0) /
          reviews.length) *
          10,
      ) / 10
    : 0;

export function summarizeRatings(
  reviews: readonly Rated[],
): RatingSummaryOfReviews {
  return {
    average: averageOf(reviews),
    total: reviews.length,
    rows: [5, 4, 3, 2, 1].map((stars) => ({
      stars,
      count: reviews.filter(({ rating }) => Math.round(rating) === stars)
        .length,
    })),
  };
}

/** A topic is rated by the reviews that use one of its words. */
export function rateTopics(
  reviews: readonly Rated[],
  topics: readonly {
    readonly name: string;
    readonly words: readonly string[];
  }[],
): readonly RatingSummaryOfTopic[] {
  return topics
    .map(({ name, words }) => {
      const about = reviews.filter(({ text }) =>
        words.some((word) => text.toLowerCase().includes(word)),
      );
      return { name, average: averageOf(about), count: about.length };
    })
    .filter(({ count }) => count);
}

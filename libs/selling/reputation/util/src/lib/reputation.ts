import {
  Review,
  averageRating,
  ratingCounts,
} from '@marketplace/entities/review/model';

/** Where most people stop hesitating. */
export const GOOD_RATING = 4.5;

/** What buyers think, in numbers. */
export interface Reputation {
  readonly count: number;
  /** Nobody has said anything yet when it is missing. */
  readonly average?: number;
  readonly stars: ReturnType<typeof ratingCounts>;
  /** How many reviews have an answer, from 0 to 1. */
  readonly answered: number;
}

/** One month, for a line that shows where it is going. */
export interface MonthOfReviews {
  /** Its first day. */
  readonly from: string;
  /** Nothing when nobody wrote. */
  readonly average: number | null;
}

type Rated = Pick<Review, 'rating' | 'answer'>;

export function reputationFrom(reviews: readonly Rated[]): Reputation {
  const answered = reviews.filter(({ answer }) => answer).length;
  return {
    count: reviews.length,
    average: averageRating(reviews),
    stars: ratingCounts(reviews),
    answered: reviews.length ? answered / reviews.length : 0,
  };
}

/** The last months, the current one at the end. */
export function reviewsByMonth(
  reviews: readonly Pick<Review, 'rating' | 'writtenAt'>[],
  count: number,
  now: Date,
): readonly MonthOfReviews[] {
  return Array.from({ length: count }, (_, index) => {
    const first = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - count + 1 + index),
    ).toISOString();
    const written = reviews.filter(
      ({ writtenAt }) => writtenAt.slice(0, 7) === first.slice(0, 7),
    );
    return {
      from: first.slice(0, 10),
      average: averageRating(written) ?? null,
    };
  });
}

/** How many people have to give five stars until the average is that good. */
export function fiveStarsUntil(
  goal: number,
  { average, count }: Pick<Reputation, 'average' | 'count'>,
): number {
  if (average === undefined || average >= goal || goal >= 5) return 0;
  // In tenths, so nothing gets lost behind the comma.
  return Math.ceil(
    (count * Math.round((goal - average) * 10)) / ((5 - goal) * 10),
  );
}

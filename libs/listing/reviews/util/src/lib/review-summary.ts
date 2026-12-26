import {
  Review,
  averageRating,
  ratingCounts,
} from '@marketplace/entities/review/model';

/** What all reviews of a listing, or of a whole market, add up to. */
export interface ReviewSummary {
  /** With one digit, such as 4.3. Missing as long as nobody wrote one. */
  readonly average?: number;
  readonly total: number;
  /** From five stars down to one. */
  readonly rows: readonly { readonly stars: number; readonly count: number }[];
  readonly withPictures: number;
}

/** Which reviews helped whoever is signed in. */
export interface HelpedAnswer {
  readonly ids: readonly string[];
}

/** The same after they said so for one of them, with how many it helped by now. */
export interface HelpedCount extends HelpedAnswer {
  readonly helpful: number;
}

export const summaryOf = (
  reviews: readonly Pick<Review, 'rating' | 'pictures'>[],
): ReviewSummary => ({
  average: averageRating(reviews),
  total: reviews.length,
  rows: ratingCounts(reviews),
  withPictures: reviews.filter(({ pictures }) => pictures.length > 0).length,
});

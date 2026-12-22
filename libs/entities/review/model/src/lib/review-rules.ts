import type { Review } from './review';
import type { ReviewStatus } from './review-options';

/** What to call one, in a list or a page title. */
export function reviewTitle(review: Review): string {
  return review.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<ReviewStatus, readonly ReviewStatus[]>> = {
  pending: ['published', 'rejected'],
  published: ['hidden'],
  hidden: ['published'],
  rejected: [],
};

const OPEN: readonly ReviewStatus[] = ['pending'];

export function nextReviewStatuses({
  status,
}: Pick<Review, 'status'>): readonly ReviewStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canReviewBecome(
  { status }: Pick<Review, 'status'>,
  next: ReviewStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isReviewOpen({ status }: Pick<Review, 'status'>): boolean {
  return OPEN.includes(status);
}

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

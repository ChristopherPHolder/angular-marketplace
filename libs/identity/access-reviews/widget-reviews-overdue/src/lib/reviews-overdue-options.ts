/** What a market can choose about this widget. */
export interface ReviewsOverdueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REVIEWS_OVERDUE_DEFAULTS: ReviewsOverdueOptions = {
  title: 'Reviews overdue',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReviewsOverdueOptions(
  options: Partial<ReviewsOverdueOptions> = {},
): ReviewsOverdueOptions {
  const chosen = { ...REVIEWS_OVERDUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

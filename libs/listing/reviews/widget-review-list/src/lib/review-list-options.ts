/** What a market can choose about this widget. */
export interface ReviewListOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REVIEW_LIST_DEFAULTS: ReviewListOptions = {
  title: 'Reviews',
  count: 6,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReviewListOptions(
  options: Partial<ReviewListOptions> = {},
): ReviewListOptions {
  const chosen = { ...REVIEW_LIST_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

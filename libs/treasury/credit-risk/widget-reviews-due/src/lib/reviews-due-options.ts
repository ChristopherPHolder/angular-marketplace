/** What a market can choose about this widget. */
export interface ReviewsDueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REVIEWS_DUE_DEFAULTS: ReviewsDueOptions = {
  title: 'Reviews due',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReviewsDueOptions(
  options: Partial<ReviewsDueOptions> = {},
): ReviewsDueOptions {
  const chosen = { ...REVIEWS_DUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

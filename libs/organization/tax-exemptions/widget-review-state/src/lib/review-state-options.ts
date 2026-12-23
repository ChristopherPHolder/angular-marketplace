/** What a market can choose about this widget. */
export interface ReviewStateOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REVIEW_STATE_DEFAULTS: ReviewStateOptions = {
  title: 'In review',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReviewStateOptions(
  options: Partial<ReviewStateOptions> = {},
): ReviewStateOptions {
  const chosen = { ...REVIEW_STATE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

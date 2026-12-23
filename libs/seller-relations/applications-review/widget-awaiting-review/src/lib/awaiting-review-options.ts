/** What a market can choose about this widget. */
export interface AwaitingReviewOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AWAITING_REVIEW_DEFAULTS: AwaitingReviewOptions = {
  title: 'Awaiting review',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAwaitingReviewOptions(
  options: Partial<AwaitingReviewOptions> = {},
): AwaitingReviewOptions {
  const chosen = { ...AWAITING_REVIEW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

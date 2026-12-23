/** What a market can choose about this widget. */
export interface WaitingReviewsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_REVIEWS_DEFAULTS: WaitingReviewsOptions = {
  title: 'Waiting reviews',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWaitingReviewsOptions(
  options: Partial<WaitingReviewsOptions> = {},
): WaitingReviewsOptions {
  const chosen = { ...WAITING_REVIEWS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

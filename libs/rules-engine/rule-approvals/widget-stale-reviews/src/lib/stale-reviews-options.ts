/** What a market can choose about this widget. */
export interface StaleReviewsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STALE_REVIEWS_DEFAULTS: StaleReviewsOptions = {
  title: 'Reviews gone stale',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStaleReviewsOptions(
  options: Partial<StaleReviewsOptions> = {},
): StaleReviewsOptions {
  const chosen = { ...STALE_REVIEWS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

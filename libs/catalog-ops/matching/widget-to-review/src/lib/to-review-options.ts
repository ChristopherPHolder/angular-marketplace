/** What a market can choose about this widget. */
export interface ToReviewOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TO_REVIEW_DEFAULTS: ToReviewOptions = {
  title: 'Matches to review',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readToReviewOptions(
  options: Partial<ToReviewOptions> = {},
): ToReviewOptions {
  const chosen = { ...TO_REVIEW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

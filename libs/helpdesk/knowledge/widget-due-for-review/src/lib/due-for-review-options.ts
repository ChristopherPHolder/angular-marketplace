/** What a market can choose about this widget. */
export interface DueForReviewOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUE_FOR_REVIEW_DEFAULTS: DueForReviewOptions = {
  title: 'Due for review',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDueForReviewOptions(
  options: Partial<DueForReviewOptions> = {},
): DueForReviewOptions {
  const chosen = { ...DUE_FOR_REVIEW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

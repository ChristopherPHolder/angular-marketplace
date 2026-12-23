/** What a market can choose about this widget. */
export interface ReviewQueueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REVIEW_QUEUE_DEFAULTS: ReviewQueueOptions = {
  title: 'Review queue',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReviewQueueOptions(
  options: Partial<ReviewQueueOptions> = {},
): ReviewQueueOptions {
  const chosen = { ...REVIEW_QUEUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

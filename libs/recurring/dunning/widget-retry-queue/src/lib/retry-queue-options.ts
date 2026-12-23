/** What a market can choose about this widget. */
export interface RetryQueueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RETRY_QUEUE_DEFAULTS: RetryQueueOptions = {
  title: 'Payments to try again',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRetryQueueOptions(
  options: Partial<RetryQueueOptions> = {},
): RetryQueueOptions {
  const chosen = { ...RETRY_QUEUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

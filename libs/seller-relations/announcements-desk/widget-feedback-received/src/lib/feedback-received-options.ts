/** What a market can choose about this widget. */
export interface FeedbackReceivedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FEEDBACK_RECEIVED_DEFAULTS: FeedbackReceivedOptions = {
  title: 'Messages by channel',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFeedbackReceivedOptions(
  options: Partial<FeedbackReceivedOptions> = {},
): FeedbackReceivedOptions {
  const chosen = { ...FEEDBACK_RECEIVED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

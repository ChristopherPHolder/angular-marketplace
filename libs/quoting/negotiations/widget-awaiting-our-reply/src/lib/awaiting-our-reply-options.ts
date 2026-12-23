/** What a market can choose about this widget. */
export interface AwaitingOurReplyOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AWAITING_OUR_REPLY_DEFAULTS: AwaitingOurReplyOptions = {
  title: 'Waiting for our reply',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAwaitingOurReplyOptions(
  options: Partial<AwaitingOurReplyOptions> = {},
): AwaitingOurReplyOptions {
  const chosen = { ...AWAITING_OUR_REPLY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

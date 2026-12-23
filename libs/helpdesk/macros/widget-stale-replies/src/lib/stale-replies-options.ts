/** What a market can choose about this widget. */
export interface StaleRepliesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STALE_REPLIES_DEFAULTS: StaleRepliesOptions = {
  title: 'Replies to revisit',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStaleRepliesOptions(
  options: Partial<StaleRepliesOptions> = {},
): StaleRepliesOptions {
  const chosen = { ...STALE_REPLIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

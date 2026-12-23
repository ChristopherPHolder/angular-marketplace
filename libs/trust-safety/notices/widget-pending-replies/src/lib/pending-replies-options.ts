/** What a market can choose about this widget. */
export interface PendingRepliesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PENDING_REPLIES_DEFAULTS: PendingRepliesOptions = {
  title: 'Pending replies',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPendingRepliesOptions(
  options: Partial<PendingRepliesOptions> = {},
): PendingRepliesOptions {
  const chosen = { ...PENDING_REPLIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

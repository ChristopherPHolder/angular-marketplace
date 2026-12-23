/** What a market can choose about this widget. */
export interface QueueShareOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const QUEUE_SHARE_DEFAULTS: QueueShareOptions = {
  title: 'Share of the queues',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readQueueShareOptions(
  options: Partial<QueueShareOptions> = {},
): QueueShareOptions {
  const chosen = { ...QUEUE_SHARE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

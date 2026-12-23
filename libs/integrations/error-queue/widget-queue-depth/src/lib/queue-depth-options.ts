/** What a market can choose about this widget. */
export interface QueueDepthOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const QUEUE_DEPTH_DEFAULTS: QueueDepthOptions = {
  title: 'Queue depth',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readQueueDepthOptions(
  options: Partial<QueueDepthOptions> = {},
): QueueDepthOptions {
  const chosen = { ...QUEUE_DEPTH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

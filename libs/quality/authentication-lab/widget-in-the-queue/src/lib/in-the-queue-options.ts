/** What a market can choose about this widget. */
export interface InTheQueueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const IN_THE_QUEUE_DEFAULTS: InTheQueueOptions = {
  title: 'In the queue',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readInTheQueueOptions(
  options: Partial<InTheQueueOptions> = {},
): InTheQueueOptions {
  const chosen = { ...IN_THE_QUEUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

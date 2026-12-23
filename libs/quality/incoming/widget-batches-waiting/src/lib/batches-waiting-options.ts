/** What a market can choose about this widget. */
export interface BatchesWaitingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BATCHES_WAITING_DEFAULTS: BatchesWaitingOptions = {
  title: 'Batches waiting',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBatchesWaitingOptions(
  options: Partial<BatchesWaitingOptions> = {},
): BatchesWaitingOptions {
  const chosen = { ...BATCHES_WAITING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

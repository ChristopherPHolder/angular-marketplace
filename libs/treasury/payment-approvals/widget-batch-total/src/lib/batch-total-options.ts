/** What a market can choose about this widget. */
export interface BatchTotalOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BATCH_TOTAL_DEFAULTS: BatchTotalOptions = {
  title: 'Batch by method',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBatchTotalOptions(
  options: Partial<BatchTotalOptions> = {},
): BatchTotalOptions {
  const chosen = { ...BATCH_TOTAL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

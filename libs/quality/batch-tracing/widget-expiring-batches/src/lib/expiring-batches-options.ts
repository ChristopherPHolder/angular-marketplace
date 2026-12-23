/** What a market can choose about this widget. */
export interface ExpiringBatchesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_BATCHES_DEFAULTS: ExpiringBatchesOptions = {
  title: 'Planned movements',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExpiringBatchesOptions(
  options: Partial<ExpiringBatchesOptions> = {},
): ExpiringBatchesOptions {
  const chosen = { ...EXPIRING_BATCHES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface RowCountsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ROW_COUNTS_DEFAULTS: RowCountsOptions = {
  title: 'Rows by source',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRowCountsOptions(
  options: Partial<RowCountsOptions> = {},
): RowCountsOptions {
  const chosen = { ...ROW_COUNTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

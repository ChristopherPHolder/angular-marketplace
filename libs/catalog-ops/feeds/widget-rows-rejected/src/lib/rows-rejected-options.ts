/** What a market can choose about this widget. */
export interface RowsRejectedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ROWS_REJECTED_DEFAULTS: RowsRejectedOptions = {
  title: 'Rows that failed',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRowsRejectedOptions(
  options: Partial<RowsRejectedOptions> = {},
): RowsRejectedOptions {
  const chosen = { ...ROWS_REJECTED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

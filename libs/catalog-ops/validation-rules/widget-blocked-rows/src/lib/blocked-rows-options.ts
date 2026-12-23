/** What a market can choose about this widget. */
export interface BlockedRowsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BLOCKED_ROWS_DEFAULTS: BlockedRowsOptions = {
  title: 'Matches by area',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBlockedRowsOptions(
  options: Partial<BlockedRowsOptions> = {},
): BlockedRowsOptions {
  const chosen = { ...BLOCKED_ROWS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

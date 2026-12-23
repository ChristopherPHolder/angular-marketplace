/** What a market can choose about this widget. */
export interface TableGapsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TABLE_GAPS_DEFAULTS: TableGapsOptions = {
  title: 'Size tables missing',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTableGapsOptions(
  options: Partial<TableGapsOptions> = {},
): TableGapsOptions {
  const chosen = { ...TABLE_GAPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

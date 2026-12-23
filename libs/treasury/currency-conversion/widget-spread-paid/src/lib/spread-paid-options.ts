/** What a market can choose about this widget. */
export interface SpreadPaidOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SPREAD_PAID_DEFAULTS: SpreadPaidOptions = {
  title: 'Converted by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSpreadPaidOptions(
  options: Partial<SpreadPaidOptions> = {},
): SpreadPaidOptions {
  const chosen = { ...SPREAD_PAID_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

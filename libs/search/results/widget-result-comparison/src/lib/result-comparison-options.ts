/** What a market can choose about this widget. */
export interface ResultComparisonOptions {
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RESULT_COMPARISON_DEFAULTS: ResultComparisonOptions = {
  count: 3,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readResultComparisonOptions(
  options: Partial<ResultComparisonOptions> = {},
): ResultComparisonOptions {
  const chosen = { ...RESULT_COMPARISON_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(5, Math.max(2, chosen.count)),
  };
}

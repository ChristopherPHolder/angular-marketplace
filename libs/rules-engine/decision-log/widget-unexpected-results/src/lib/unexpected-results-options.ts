/** What a market can choose about this widget. */
export interface UnexpectedResultsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNEXPECTED_RESULTS_DEFAULTS: UnexpectedResultsOptions = {
  title: 'Results to look at',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnexpectedResultsOptions(
  options: Partial<UnexpectedResultsOptions> = {},
): UnexpectedResultsOptions {
  const chosen = { ...UNEXPECTED_RESULTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

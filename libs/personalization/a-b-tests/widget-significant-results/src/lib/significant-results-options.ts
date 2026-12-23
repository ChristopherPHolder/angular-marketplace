/** What a market can choose about this widget. */
export interface SignificantResultsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SIGNIFICANT_RESULTS_DEFAULTS: SignificantResultsOptions = {
  title: 'Significant results',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSignificantResultsOptions(
  options: Partial<SignificantResultsOptions> = {},
): SignificantResultsOptions {
  const chosen = { ...SIGNIFICANT_RESULTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

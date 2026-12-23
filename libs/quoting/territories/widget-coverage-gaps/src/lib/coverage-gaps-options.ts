/** What a market can choose about this widget. */
export interface CoverageGapsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COVERAGE_GAPS_DEFAULTS: CoverageGapsOptions = {
  title: 'Prospects to approach',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCoverageGapsOptions(
  options: Partial<CoverageGapsOptions> = {},
): CoverageGapsOptions {
  const chosen = { ...COVERAGE_GAPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

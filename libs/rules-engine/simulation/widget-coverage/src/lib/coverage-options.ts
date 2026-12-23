/** What a market can choose about this widget. */
export interface CoverageOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const COVERAGE_DEFAULTS: CoverageOptions = {
  title: 'Simulations finished',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCoverageOptions(
  options: Partial<CoverageOptions> = {},
): CoverageOptions {
  return { ...COVERAGE_DEFAULTS, ...options };
}

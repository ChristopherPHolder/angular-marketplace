/** What a market can choose about this widget. */
export interface FailedTestsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FAILED_TESTS_DEFAULTS: FailedTestsOptions = {
  title: 'Failed tests',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFailedTestsOptions(
  options: Partial<FailedTestsOptions> = {},
): FailedTestsOptions {
  const chosen = { ...FAILED_TESTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

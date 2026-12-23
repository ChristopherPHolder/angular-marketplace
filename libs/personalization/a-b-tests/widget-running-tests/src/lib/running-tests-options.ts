/** What a market can choose about this widget. */
export interface RunningTestsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RUNNING_TESTS_DEFAULTS: RunningTestsOptions = {
  title: 'Running tests',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRunningTestsOptions(
  options: Partial<RunningTestsOptions> = {},
): RunningTestsOptions {
  const chosen = { ...RUNNING_TESTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface RunningNowOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RUNNING_NOW_DEFAULTS: RunningNowOptions = {
  title: 'Running now',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRunningNowOptions(
  options: Partial<RunningNowOptions> = {},
): RunningNowOptions {
  const chosen = { ...RUNNING_NOW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

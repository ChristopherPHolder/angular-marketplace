/** What a market can choose about this widget. */
export interface RunningLowOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RUNNING_LOW_DEFAULTS: RunningLowOptions = {
  title: 'Running low',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRunningLowOptions(
  options: Partial<RunningLowOptions> = {},
): RunningLowOptions {
  const chosen = { ...RUNNING_LOW_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

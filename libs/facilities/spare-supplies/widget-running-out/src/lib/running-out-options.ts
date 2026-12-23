/** What a market can choose about this widget. */
export interface RunningOutOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RUNNING_OUT_DEFAULTS: RunningOutOptions = {
  title: 'Running out',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRunningOutOptions(
  options: Partial<RunningOutOptions> = {},
): RunningOutOptions {
  const chosen = { ...RUNNING_OUT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

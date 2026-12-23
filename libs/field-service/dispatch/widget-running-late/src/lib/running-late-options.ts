/** What a market can choose about this widget. */
export interface RunningLateOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RUNNING_LATE_DEFAULTS: RunningLateOptions = {
  title: 'On the road',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRunningLateOptions(
  options: Partial<RunningLateOptions> = {},
): RunningLateOptions {
  const chosen = { ...RUNNING_LATE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

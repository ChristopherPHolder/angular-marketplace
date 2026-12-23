/** What a market can choose about this widget. */
export interface RunningExportsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RUNNING_EXPORTS_DEFAULTS: RunningExportsOptions = {
  title: 'Running exports',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRunningExportsOptions(
  options: Partial<RunningExportsOptions> = {},
): RunningExportsOptions {
  const chosen = { ...RUNNING_EXPORTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

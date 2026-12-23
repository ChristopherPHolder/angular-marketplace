/** What a market can choose about this widget. */
export interface RunsTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RUNS_TODAY_DEFAULTS: RunsTodayOptions = {
  title: 'Runs today',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRunsTodayOptions(
  options: Partial<RunsTodayOptions> = {},
): RunsTodayOptions {
  const chosen = { ...RUNS_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

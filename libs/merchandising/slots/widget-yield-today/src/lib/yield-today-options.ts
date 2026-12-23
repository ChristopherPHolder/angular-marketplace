/** What a market can choose about this widget. */
export interface YieldTodayOptions {
  readonly title: string;
  readonly target: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const YIELD_TODAY_DEFAULTS: YieldTodayOptions = {
  title: 'Use of the slots',
  target: 100,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readYieldTodayOptions(
  options: Partial<YieldTodayOptions> = {},
): YieldTodayOptions {
  const chosen = { ...YIELD_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    target: Math.min(1000, Math.max(1, chosen.target)),
  };
}

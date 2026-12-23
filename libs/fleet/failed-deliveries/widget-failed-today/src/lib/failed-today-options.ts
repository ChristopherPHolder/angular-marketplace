/** What a market can choose about this widget. */
export interface FailedTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FAILED_TODAY_DEFAULTS: FailedTodayOptions = {
  title: 'Failed deliveries',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFailedTodayOptions(
  options: Partial<FailedTodayOptions> = {},
): FailedTodayOptions {
  const chosen = { ...FAILED_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

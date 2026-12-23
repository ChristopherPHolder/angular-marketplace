/** What a market can choose about this widget. */
export interface ExpectedTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPECTED_TODAY_DEFAULTS: ExpectedTodayOptions = {
  title: 'Expected today',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExpectedTodayOptions(
  options: Partial<ExpectedTodayOptions> = {},
): ExpectedTodayOptions {
  const chosen = { ...EXPECTED_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

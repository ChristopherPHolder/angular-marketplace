/** What a market can choose about this widget. */
export interface IssuedTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ISSUED_TODAY_DEFAULTS: IssuedTodayOptions = {
  title: 'Issued lately',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readIssuedTodayOptions(
  options: Partial<IssuedTodayOptions> = {},
): IssuedTodayOptions {
  const chosen = { ...ISSUED_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

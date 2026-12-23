/** What a market can choose about this widget. */
export interface DeclineRateOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DECLINE_RATE_DEFAULTS: DeclineRateOptions = {
  title: 'Providers by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDeclineRateOptions(
  options: Partial<DeclineRateOptions> = {},
): DeclineRateOptions {
  const chosen = { ...DECLINE_RATE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface RateGapsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RATE_GAPS_DEFAULTS: RateGapsOptions = {
  title: 'Rates not yet in force',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRateGapsOptions(
  options: Partial<RateGapsOptions> = {},
): RateGapsOptions {
  const chosen = { ...RATE_GAPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

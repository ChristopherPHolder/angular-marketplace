/** What a market can choose about this widget. */
export interface ChangedRatesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHANGED_RATES_DEFAULTS: ChangedRatesOptions = {
  title: 'Changed rates',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readChangedRatesOptions(
  options: Partial<ChangedRatesOptions> = {},
): ChangedRatesOptions {
  const chosen = { ...CHANGED_RATES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

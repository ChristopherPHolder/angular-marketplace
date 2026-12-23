/** What a market can choose about this widget. */
export interface UnpricedCurrenciesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNPRICED_CURRENCIES_DEFAULTS: UnpricedCurrenciesOptions = {
  title: 'Lists without a market',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnpricedCurrenciesOptions(
  options: Partial<UnpricedCurrenciesOptions> = {},
): UnpricedCurrenciesOptions {
  const chosen = { ...UNPRICED_CURRENCIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

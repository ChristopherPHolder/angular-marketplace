/** What a market can choose about this widget. */
export interface PriceHistoryOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PRICE_HISTORY_DEFAULTS: PriceHistoryOptions = {
  title: 'Price so far',
  attribute: 'price-history',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readPriceHistoryOptions(
  options: Partial<PriceHistoryOptions> = {},
): PriceHistoryOptions {
  return { ...PRICE_HISTORY_DEFAULTS, ...options };
}

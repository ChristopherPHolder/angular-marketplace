/** What a market can choose about this widget. */
export interface OutOfStockOffersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OUT_OF_STOCK_OFFERS_DEFAULTS: OutOfStockOffersOptions = {
  title: 'Sold out',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOutOfStockOffersOptions(
  options: Partial<OutOfStockOffersOptions> = {},
): OutOfStockOffersOptions {
  const chosen = { ...OUT_OF_STOCK_OFFERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

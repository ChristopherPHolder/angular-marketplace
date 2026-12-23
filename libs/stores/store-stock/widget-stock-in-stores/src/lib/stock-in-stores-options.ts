/** What a market can choose about this widget. */
export interface StockInStoresOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STOCK_IN_STORES_DEFAULTS: StockInStoresOptions = {
  title: 'In stock',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStockInStoresOptions(
  options: Partial<StockInStoresOptions> = {},
): StockInStoresOptions {
  const chosen = { ...STOCK_IN_STORES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

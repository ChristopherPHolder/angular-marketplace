/** What a market can choose about this widget. */
export interface StockForSwapsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STOCK_FOR_SWAPS_DEFAULTS: StockForSwapsOptions = {
  title: 'Stock for swaps',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStockForSwapsOptions(
  options: Partial<StockForSwapsOptions> = {},
): StockForSwapsOptions {
  const chosen = { ...STOCK_FOR_SWAPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface StockForBoxesOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const STOCK_FOR_BOXES_DEFAULTS: StockForBoxesOptions = {
  title: 'Ready to pack',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readStockForBoxesOptions(
  options: Partial<StockForBoxesOptions> = {},
): StockForBoxesOptions {
  return { ...STOCK_FOR_BOXES_DEFAULTS, ...options };
}

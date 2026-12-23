/** What a market can choose about this widget. */
export interface StockOfRetiringOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STOCK_OF_RETIRING_DEFAULTS: StockOfRetiringOptions = {
  title: 'Retired items',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStockOfRetiringOptions(
  options: Partial<StockOfRetiringOptions> = {},
): StockOfRetiringOptions {
  const chosen = { ...STOCK_OF_RETIRING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

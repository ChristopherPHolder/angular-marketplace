/** What a market can choose about this widget. */
export interface BoxStockOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BOX_STOCK_DEFAULTS: BoxStockOptions = {
  title: 'Box stock',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBoxStockOptions(
  options: Partial<BoxStockOptions> = {},
): BoxStockOptions {
  const chosen = { ...BOX_STOCK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

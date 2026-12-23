/** What a market can choose about this widget. */
export interface AgingStockOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AGING_STOCK_DEFAULTS: AgingStockOptions = {
  title: 'Price lists in force',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAgingStockOptions(
  options: Partial<AgingStockOptions> = {},
): AgingStockOptions {
  const chosen = { ...AGING_STOCK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

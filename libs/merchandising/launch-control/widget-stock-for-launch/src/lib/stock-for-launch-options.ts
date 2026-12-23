/** What a market can choose about this widget. */
export interface StockForLaunchOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STOCK_FOR_LAUNCH_DEFAULTS: StockForLaunchOptions = {
  title: 'Stock for the launch',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStockForLaunchOptions(
  options: Partial<StockForLaunchOptions> = {},
): StockForLaunchOptions {
  const chosen = { ...STOCK_FOR_LAUNCH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

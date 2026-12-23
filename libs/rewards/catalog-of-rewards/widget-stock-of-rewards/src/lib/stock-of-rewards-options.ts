/** What a market can choose about this widget. */
export interface StockOfRewardsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STOCK_OF_REWARDS_DEFAULTS: StockOfRewardsOptions = {
  title: 'Running out',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStockOfRewardsOptions(
  options: Partial<StockOfRewardsOptions> = {},
): StockOfRewardsOptions {
  const chosen = { ...STOCK_OF_REWARDS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

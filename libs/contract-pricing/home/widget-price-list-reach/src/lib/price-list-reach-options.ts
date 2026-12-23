/** What a market can choose about this widget. */
export interface PriceListReachOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PRICE_LIST_REACH_DEFAULTS: PriceListReachOptions = {
  title: 'Price lists by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPriceListReachOptions(
  options: Partial<PriceListReachOptions> = {},
): PriceListReachOptions {
  const chosen = { ...PRICE_LIST_REACH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

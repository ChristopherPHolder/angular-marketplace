/** What a market can choose about this widget. */
export interface TopSellersOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_SELLERS_DEFAULTS: TopSellersOptions = {
  title: 'Top sellers',
  period: 'last-30-days',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTopSellersOptions(
  options: Partial<TopSellersOptions> = {},
): TopSellersOptions {
  const chosen = { ...TOP_SELLERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

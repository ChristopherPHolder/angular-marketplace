/** What a market can choose about this widget. */
export interface BestSellersOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BEST_SELLERS_DEFAULTS: BestSellersOptions = {
  title: 'What sells best',
  period: 'last-30-days',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBestSellersOptions(
  options: Partial<BestSellersOptions> = {},
): BestSellersOptions {
  const chosen = { ...BEST_SELLERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

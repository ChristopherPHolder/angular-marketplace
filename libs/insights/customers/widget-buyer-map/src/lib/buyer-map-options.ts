/** What a market can choose about this widget. */
export interface BuyerMapOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BUYER_MAP_DEFAULTS: BuyerMapOptions = {
  title: 'Where your buyers are',
  period: 'last-30-days',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBuyerMapOptions(
  options: Partial<BuyerMapOptions> = {},
): BuyerMapOptions {
  const chosen = { ...BUYER_MAP_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

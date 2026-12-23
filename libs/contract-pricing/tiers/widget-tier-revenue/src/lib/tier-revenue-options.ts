/** What a market can choose about this widget. */
export interface TierRevenueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TIER_REVENUE_DEFAULTS: TierRevenueOptions = {
  title: 'Items by kind',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTierRevenueOptions(
  options: Partial<TierRevenueOptions> = {},
): TierRevenueOptions {
  const chosen = { ...TIER_REVENUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

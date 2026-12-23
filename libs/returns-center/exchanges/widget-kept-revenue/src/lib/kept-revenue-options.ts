/** What a market can choose about this widget. */
export interface KeptRevenueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const KEPT_REVENUE_DEFAULTS: KeptRevenueOptions = {
  title: 'Revenue that stayed',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readKeptRevenueOptions(
  options: Partial<KeptRevenueOptions> = {},
): KeptRevenueOptions {
  const chosen = { ...KEPT_REVENUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

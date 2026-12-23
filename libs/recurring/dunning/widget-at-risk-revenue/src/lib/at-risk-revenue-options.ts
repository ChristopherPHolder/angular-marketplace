/** What a market can choose about this widget. */
export interface AtRiskRevenueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AT_RISK_REVENUE_DEFAULTS: AtRiskRevenueOptions = {
  title: 'Money at risk',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAtRiskRevenueOptions(
  options: Partial<AtRiskRevenueOptions> = {},
): AtRiskRevenueOptions {
  const chosen = { ...AT_RISK_REVENUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface AtRiskSellersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AT_RISK_SELLERS_DEFAULTS: AtRiskSellersOptions = {
  title: 'At-risk sellers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAtRiskSellersOptions(
  options: Partial<AtRiskSellersOptions> = {},
): AtRiskSellersOptions {
  const chosen = { ...AT_RISK_SELLERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

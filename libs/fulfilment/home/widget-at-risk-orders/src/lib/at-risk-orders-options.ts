/** What a market can choose about this widget. */
export interface AtRiskOrdersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AT_RISK_ORDERS_DEFAULTS: AtRiskOrdersOptions = {
  title: 'Orders at risk',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAtRiskOrdersOptions(
  options: Partial<AtRiskOrdersOptions> = {},
): AtRiskOrdersOptions {
  const chosen = { ...AT_RISK_ORDERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

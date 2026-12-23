/** What a market can choose about this widget. */
export interface MarginAtRiskOptions {
  readonly title: string;
  readonly price: number;
  readonly cost: number;
}

export const MARGIN_AT_RISK_DEFAULTS: MarginAtRiskOptions = {
  title: 'Margin check',
  price: 100,
  cost: 70,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMarginAtRiskOptions(
  options: Partial<MarginAtRiskOptions> = {},
): MarginAtRiskOptions {
  const chosen = { ...MARGIN_AT_RISK_DEFAULTS, ...options };
  return {
    ...chosen,
    price: Math.min(100000, Math.max(1, chosen.price)),
    cost: Math.min(100000, Math.max(0, chosen.cost)),
  };
}

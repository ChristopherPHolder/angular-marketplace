/** What a market can choose about this widget. */
export interface AtRiskAmountOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AT_RISK_AMOUNT_DEFAULTS: AtRiskAmountOptions = {
  title: 'Amount at risk',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAtRiskAmountOptions(
  options: Partial<AtRiskAmountOptions> = {},
): AtRiskAmountOptions {
  const chosen = { ...AT_RISK_AMOUNT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

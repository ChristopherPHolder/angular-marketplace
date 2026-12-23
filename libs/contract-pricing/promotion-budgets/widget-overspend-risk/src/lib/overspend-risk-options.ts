/** What a market can choose about this widget. */
export interface OverspendRiskOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERSPEND_RISK_DEFAULTS: OverspendRiskOptions = {
  title: 'At risk of overspending',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverspendRiskOptions(
  options: Partial<OverspendRiskOptions> = {},
): OverspendRiskOptions {
  const chosen = { ...OVERSPEND_RISK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

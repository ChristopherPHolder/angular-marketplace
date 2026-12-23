/** What a market can choose about this widget. */
export interface RenewalsAtRiskOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RENEWALS_AT_RISK_DEFAULTS: RenewalsAtRiskOptions = {
  title: 'Renewals at risk',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRenewalsAtRiskOptions(
  options: Partial<RenewalsAtRiskOptions> = {},
): RenewalsAtRiskOptions {
  const chosen = { ...RENEWALS_AT_RISK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

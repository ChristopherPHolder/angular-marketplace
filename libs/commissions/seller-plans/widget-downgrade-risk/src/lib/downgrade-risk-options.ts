/** What a market can choose about this widget. */
export interface DowngradeRiskOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DOWNGRADE_RISK_DEFAULTS: DowngradeRiskOptions = {
  title: 'Downgrade risk',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDowngradeRiskOptions(
  options: Partial<DowngradeRiskOptions> = {},
): DowngradeRiskOptions {
  const chosen = { ...DOWNGRADE_RISK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

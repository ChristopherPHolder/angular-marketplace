/** What a market can choose about this widget. */
export interface RiskScoreOptions {
  readonly title: string;
}

export const RISK_SCORE_DEFAULTS: RiskScoreOptions = {
  title: 'Riskiest account',
};

export const readRiskScoreOptions = (
  options: Partial<RiskScoreOptions> = {},
): RiskScoreOptions => ({ ...RISK_SCORE_DEFAULTS, ...options });

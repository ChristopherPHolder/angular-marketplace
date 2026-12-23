/** What a market can choose about this widget. */
export interface HighRiskTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const HIGH_RISK_TODAY_DEFAULTS: HighRiskTodayOptions = {
  title: 'High risk',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readHighRiskTodayOptions(
  options: Partial<HighRiskTodayOptions> = {},
): HighRiskTodayOptions {
  const chosen = { ...HIGH_RISK_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface FatigueRiskOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FATIGUE_RISK_DEFAULTS: FatigueRiskOptions = {
  title: 'Fatigue risk',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFatigueRiskOptions(
  options: Partial<FatigueRiskOptions> = {},
): FatigueRiskOptions {
  const chosen = { ...FATIGUE_RISK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

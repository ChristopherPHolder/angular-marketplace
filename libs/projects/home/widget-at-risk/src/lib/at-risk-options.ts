/** What a market can choose about this widget. */
export interface AtRiskOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AT_RISK_DEFAULTS: AtRiskOptions = {
  title: 'At risk',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAtRiskOptions(
  options: Partial<AtRiskOptions> = {},
): AtRiskOptions {
  const chosen = { ...AT_RISK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface PatternAlertsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PATTERN_ALERTS_DEFAULTS: PatternAlertsOptions = {
  title: 'Patterns',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPatternAlertsOptions(
  options: Partial<PatternAlertsOptions> = {},
): PatternAlertsOptions {
  const chosen = { ...PATTERN_ALERTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

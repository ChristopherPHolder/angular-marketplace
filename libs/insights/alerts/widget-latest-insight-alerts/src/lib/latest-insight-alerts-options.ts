/** What a market can choose about this widget. */
export interface LatestInsightAlertsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LATEST_INSIGHT_ALERTS_DEFAULTS: LatestInsightAlertsOptions = {
  title: 'Something changed',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLatestInsightAlertsOptions(
  options: Partial<LatestInsightAlertsOptions> = {},
): LatestInsightAlertsOptions {
  const chosen = { ...LATEST_INSIGHT_ALERTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

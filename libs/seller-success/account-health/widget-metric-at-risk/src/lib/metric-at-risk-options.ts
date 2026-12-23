/** What a market can choose about this widget. */
export interface MetricAtRiskOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const METRIC_AT_RISK_DEFAULTS: MetricAtRiskOptions = {
  title: 'Numbers to watch',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMetricAtRiskOptions(
  options: Partial<MetricAtRiskOptions> = {},
): MetricAtRiskOptions {
  const chosen = { ...METRIC_AT_RISK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

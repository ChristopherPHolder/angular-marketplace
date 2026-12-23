/** What a market can choose about this widget. */
export interface FunnelChartOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FUNNEL_CHART_DEFAULTS: FunnelChartOptions = {
  title: 'The way to an order',
  period: 'last-30-days',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFunnelChartOptions(
  options: Partial<FunnelChartOptions> = {},
): FunnelChartOptions {
  const chosen = { ...FUNNEL_CHART_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

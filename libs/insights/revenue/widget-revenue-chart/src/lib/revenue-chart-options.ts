/** What a market can choose about this widget. */
export interface RevenueChartOptions {
  readonly title: string;
  readonly metric: 'revenue' | 'orders' | 'refunds';
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const REVENUE_CHART_DEFAULTS: RevenueChartOptions = {
  title: 'Revenue',
  metric: 'revenue',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readRevenueChartOptions(
  options: Partial<RevenueChartOptions> = {},
): RevenueChartOptions {
  return { ...REVENUE_CHART_DEFAULTS, ...options };
}

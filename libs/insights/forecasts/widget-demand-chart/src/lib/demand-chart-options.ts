/** What a market can choose about this widget. */
export interface DemandChartOptions {
  readonly title: string;
  readonly metric: 'demand' | 'supply';
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const DEMAND_CHART_DEFAULTS: DemandChartOptions = {
  title: 'What people will look for',
  metric: 'demand',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readDemandChartOptions(
  options: Partial<DemandChartOptions> = {},
): DemandChartOptions {
  return { ...DEMAND_CHART_DEFAULTS, ...options };
}

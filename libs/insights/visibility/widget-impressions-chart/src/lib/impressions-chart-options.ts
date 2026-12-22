/** What a market can choose about this widget. */
export interface ImpressionsChartOptions {
  readonly title: string;
  readonly metric: 'impressions' | 'position' | 'click-rate';
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const IMPRESSIONS_CHART_DEFAULTS: ImpressionsChartOptions = {
  title: 'How often people see you',
  metric: 'impressions',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readImpressionsChartOptions(
  options: Partial<ImpressionsChartOptions> = {},
): ImpressionsChartOptions {
  return { ...IMPRESSIONS_CHART_DEFAULTS, ...options };
}

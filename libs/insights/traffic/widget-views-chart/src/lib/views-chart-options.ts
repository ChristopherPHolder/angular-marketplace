/** What a market can choose about this widget. */
export interface ViewsChartOptions {
  readonly title: string;
  readonly metric: 'views' | 'visitors' | 'time-on-page';
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const VIEWS_CHART_DEFAULTS: ViewsChartOptions = {
  title: 'Visits to your listings',
  metric: 'views',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readViewsChartOptions(
  options: Partial<ViewsChartOptions> = {},
): ViewsChartOptions {
  return { ...VIEWS_CHART_DEFAULTS, ...options };
}

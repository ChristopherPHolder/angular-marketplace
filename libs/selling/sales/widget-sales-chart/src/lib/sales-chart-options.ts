/** What a market can choose about this widget. */
export interface SalesChartOptions {
  readonly title: string;
  /** How many days it starts with. */
  readonly days: '7' | '30' | '90';
}

export const SALES_CHART_DEFAULTS: SalesChartOptions = {
  title: 'What you sold',
  days: '30',
};

/** Fills the gaps. */
export function readSalesChartOptions(
  options: Partial<SalesChartOptions> = {},
): SalesChartOptions {
  return { ...SALES_CHART_DEFAULTS, ...options };
}

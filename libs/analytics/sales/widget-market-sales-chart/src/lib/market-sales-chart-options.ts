/** What a market can choose about this widget. */
export interface MarketSalesChartOptions {
  readonly title: string;
  readonly metric: 'revenue' | 'orders' | 'average-order';
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const MARKET_SALES_CHART_DEFAULTS: MarketSalesChartOptions = {
  title: 'Sales',
  metric: 'revenue',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readMarketSalesChartOptions(
  options: Partial<MarketSalesChartOptions> = {},
): MarketSalesChartOptions {
  return { ...MARKET_SALES_CHART_DEFAULTS, ...options };
}

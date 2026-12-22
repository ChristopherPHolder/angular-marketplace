/** What a market can choose about this widget. */
export interface ConversionChartOptions {
  readonly title: string;
  readonly metric: 'orders' | 'bag-adds' | 'conversion';
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const CONVERSION_CHART_DEFAULTS: ConversionChartOptions = {
  title: 'From looking to buying',
  metric: 'conversion',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readConversionChartOptions(
  options: Partial<ConversionChartOptions> = {},
): ConversionChartOptions {
  return { ...CONVERSION_CHART_DEFAULTS, ...options };
}

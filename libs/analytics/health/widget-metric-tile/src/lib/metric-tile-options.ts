/** What a market can choose about this widget. */
export interface MetricTileOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const METRIC_TILE_DEFAULTS: MetricTileOptions = {
  title: 'Visitors',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readMetricTileOptions(
  options: Partial<MetricTileOptions> = {},
): MetricTileOptions {
  return { ...METRIC_TILE_DEFAULTS, ...options };
}

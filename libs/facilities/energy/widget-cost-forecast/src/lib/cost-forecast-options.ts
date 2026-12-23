/** What a market can choose about this widget. */
export interface CostForecastOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COST_FORECAST_DEFAULTS: CostForecastOptions = {
  title: 'Readings by group',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCostForecastOptions(
  options: Partial<CostForecastOptions> = {},
): CostForecastOptions {
  const chosen = { ...COST_FORECAST_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

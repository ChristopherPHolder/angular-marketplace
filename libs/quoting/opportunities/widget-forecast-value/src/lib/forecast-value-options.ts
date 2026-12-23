/** What a market can choose about this widget. */
export interface ForecastValueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FORECAST_VALUE_DEFAULTS: ForecastValueOptions = {
  title: 'Forecast by kind',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readForecastValueOptions(
  options: Partial<ForecastValueOptions> = {},
): ForecastValueOptions {
  const chosen = { ...FORECAST_VALUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

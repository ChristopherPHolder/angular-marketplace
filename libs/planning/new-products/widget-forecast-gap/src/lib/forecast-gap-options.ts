/** What a market can choose about this widget. */
export interface ForecastGapOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FORECAST_GAP_DEFAULTS: ForecastGapOptions = {
  title: 'Forecasts to set',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readForecastGapOptions(
  options: Partial<ForecastGapOptions> = {},
): ForecastGapOptions {
  const chosen = { ...FORECAST_GAP_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

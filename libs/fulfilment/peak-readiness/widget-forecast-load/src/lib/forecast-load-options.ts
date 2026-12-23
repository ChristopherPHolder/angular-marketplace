/** What a market can choose about this widget. */
export interface ForecastLoadOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const FORECAST_LOAD_DEFAULTS: ForecastLoadOptions = {
  title: 'Forecast load',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readForecastLoadOptions(
  options: Partial<ForecastLoadOptions> = {},
): ForecastLoadOptions {
  return { ...FORECAST_LOAD_DEFAULTS, ...options };
}

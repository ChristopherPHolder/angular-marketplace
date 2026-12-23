/** What a market can choose about this widget. */
export interface ForecastHeadlineOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const FORECAST_HEADLINE_DEFAULTS: ForecastHeadlineOptions = {
  title: 'Forecast headline',
  link: 'Open forecast headline',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readForecastHeadlineOptions(
  options: Partial<ForecastHeadlineOptions> = {},
): ForecastHeadlineOptions {
  return { ...FORECAST_HEADLINE_DEFAULTS, ...options };
}

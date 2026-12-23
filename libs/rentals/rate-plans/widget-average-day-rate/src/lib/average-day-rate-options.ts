/** What a market can choose about this widget. */
export interface AverageDayRateOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const AVERAGE_DAY_RATE_DEFAULTS: AverageDayRateOptions = {
  title: 'A day rate to look at',
  link: 'Open a day rate to look at',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readAverageDayRateOptions(
  options: Partial<AverageDayRateOptions> = {},
): AverageDayRateOptions {
  return { ...AVERAGE_DAY_RATE_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface RateIncreaseOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RATE_INCREASE_DEFAULTS: RateIncreaseOptions = {
  title: 'Next rate change',
  link: 'Open the rate card',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRateIncreaseOptions(
  options: Partial<RateIncreaseOptions> = {},
): RateIncreaseOptions {
  return { ...RATE_INCREASE_DEFAULTS, ...options };
}

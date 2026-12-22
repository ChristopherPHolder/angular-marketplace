/** What a market can choose about this widget. */
export interface PriceHistogramOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PRICE_HISTOGRAM_DEFAULTS: PriceHistogramOptions = {
  title: 'What do you want to spend?',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readPriceHistogramOptions(
  options: Partial<PriceHistogramOptions> = {},
): PriceHistogramOptions {
  return { ...PRICE_HISTOGRAM_DEFAULTS, ...options };
}

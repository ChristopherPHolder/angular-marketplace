/** What a market can choose about this widget. */
export interface ConversionTodayOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONVERSION_TODAY_DEFAULTS: ConversionTodayOptions = {
  title: 'Quotes accepted',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readConversionTodayOptions(
  options: Partial<ConversionTodayOptions> = {},
): ConversionTodayOptions {
  return { ...CONVERSION_TODAY_DEFAULTS, ...options };
}

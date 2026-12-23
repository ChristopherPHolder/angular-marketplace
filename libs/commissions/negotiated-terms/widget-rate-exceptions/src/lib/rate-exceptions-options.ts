/** One line in the studio. */
export interface RateExceptionsRecord {
  readonly seller: string;
  readonly rate: string;
  readonly until: string;
}

/** What a market can choose about this widget. */
export interface RateExceptionsOptions {
  readonly title: string;
  readonly rows: readonly RateExceptionsRecord[];
}

export const RATE_EXCEPTIONS_DEFAULTS: RateExceptionsOptions = {
  title: 'Rate exceptions',
  rows: [
    {
      seller: 'Nordlicht Outdoor',
      rate: '7 %',
      until: 'June',
    },
    {
      seller: 'Pixel Parts',
      rate: '6.5 %',
      until: 'March',
    },
    {
      seller: 'Casa Verde',
      rate: '9 %',
      until: 'December',
    },
  ],
};

/** Fills the gaps. */
export function readRateExceptionsOptions(
  options: Partial<RateExceptionsOptions> = {},
): RateExceptionsOptions {
  return { ...RATE_EXCEPTIONS_DEFAULTS, ...options };
}

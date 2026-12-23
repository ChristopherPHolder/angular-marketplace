/** One line in the studio. */
export interface ResponseRatePoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface ResponseRateOptions {
  readonly title: string;
  readonly rows: readonly ResponseRatePoint[];
}

export const RESPONSE_RATE_DEFAULTS: ResponseRateOptions = {
  title: 'Response rate',
  rows: [
    {
      label: 'July',
      value: 18,
    },
    {
      label: 'August',
      value: 21,
    },
    {
      label: 'September',
      value: 27,
    },
    {
      label: 'October',
      value: 25,
    },
    {
      label: 'November',
      value: 31,
    },
  ],
};

/** Fills the gaps. */
export function readResponseRateOptions(
  options: Partial<ResponseRateOptions> = {},
): ResponseRateOptions {
  return { ...RESPONSE_RATE_DEFAULTS, ...options };
}

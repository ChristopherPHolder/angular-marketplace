/** One line in the studio. */
export interface OptInTrendPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface OptInTrendOptions {
  readonly title: string;
  readonly rows: readonly OptInTrendPoint[];
}

export const OPT_IN_TREND_DEFAULTS: OptInTrendOptions = {
  title: 'Opt-in trend',
  rows: [
    {
      label: 'July',
      value: 51,
    },
    {
      label: 'August',
      value: 53,
    },
    {
      label: 'September',
      value: 52,
    },
    {
      label: 'October',
      value: 56,
    },
    {
      label: 'November',
      value: 58,
    },
  ],
};

/** Fills the gaps. */
export function readOptInTrendOptions(
  options: Partial<OptInTrendOptions> = {},
): OptInTrendOptions {
  return { ...OPT_IN_TREND_DEFAULTS, ...options };
}

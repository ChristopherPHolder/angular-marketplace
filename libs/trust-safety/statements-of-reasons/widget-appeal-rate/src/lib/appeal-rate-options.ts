/** One line in the studio. */
export interface AppealRatePoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface AppealRateOptions {
  readonly title: string;
  readonly rows: readonly AppealRatePoint[];
}

export const APPEAL_RATE_DEFAULTS: AppealRateOptions = {
  title: 'Appeal rate',
  rows: [
    {
      label: 'July',
      value: 6,
    },
    {
      label: 'August',
      value: 7,
    },
    {
      label: 'September',
      value: 5,
    },
    {
      label: 'October',
      value: 4,
    },
    {
      label: 'November',
      value: 4,
    },
  ],
};

/** Fills the gaps. */
export function readAppealRateOptions(
  options: Partial<AppealRateOptions> = {},
): AppealRateOptions {
  return { ...APPEAL_RATE_DEFAULTS, ...options };
}

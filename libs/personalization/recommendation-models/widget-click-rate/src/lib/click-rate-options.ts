/** One line in the studio. */
export interface ClickRatePoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface ClickRateOptions {
  readonly title: string;
  readonly rows: readonly ClickRatePoint[];
}

export const CLICK_RATE_DEFAULTS: ClickRateOptions = {
  title: 'Click rate',
  rows: [
    {
      label: 'Week 46',
      value: 5,
    },
    {
      label: 'Week 47',
      value: 6,
    },
    {
      label: 'Week 48',
      value: 8,
    },
    {
      label: 'Week 49',
      value: 7,
    },
    {
      label: 'Week 50',
      value: 9,
    },
  ],
};

/** Fills the gaps. */
export function readClickRateOptions(
  options: Partial<ClickRateOptions> = {},
): ClickRateOptions {
  return { ...CLICK_RATE_DEFAULTS, ...options };
}

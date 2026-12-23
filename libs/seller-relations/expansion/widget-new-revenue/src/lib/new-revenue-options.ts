/** One line in the studio. */
export interface NewRevenuePoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface NewRevenueOptions {
  readonly title: string;
  readonly rows: readonly NewRevenuePoint[];
}

export const NEW_REVENUE_DEFAULTS: NewRevenueOptions = {
  title: 'Revenue abroad',
  rows: [
    {
      label: 'July',
      value: 120,
    },
    {
      label: 'August',
      value: 155,
    },
    {
      label: 'September',
      value: 190,
    },
    {
      label: 'October',
      value: 248,
    },
    {
      label: 'November',
      value: 305,
    },
  ],
};

/** Fills the gaps. */
export function readNewRevenueOptions(
  options: Partial<NewRevenueOptions> = {},
): NewRevenueOptions {
  return { ...NEW_REVENUE_DEFAULTS, ...options };
}

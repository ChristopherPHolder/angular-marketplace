/** One line in the studio. */
export interface MostViewedPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface MostViewedOptions {
  readonly title: string;
  readonly rows: readonly MostViewedPoint[];
}

export const MOST_VIEWED_DEFAULTS: MostViewedOptions = {
  title: 'Most viewed',
  rows: [
    {
      label: 'Daily sales',
      value: 842,
    },
    {
      label: 'Seller health',
      value: 517,
    },
    {
      label: 'Delivery times',
      value: 306,
    },
    {
      label: 'Marketing spend',
      value: 188,
    },
  ],
};

/** Fills the gaps. */
export function readMostViewedOptions(
  options: Partial<MostViewedOptions> = {},
): MostViewedOptions {
  return { ...MOST_VIEWED_DEFAULTS, ...options };
}

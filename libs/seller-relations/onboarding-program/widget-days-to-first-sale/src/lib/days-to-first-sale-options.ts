/** One line in the studio. */
export interface DaysToFirstSalePoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface DaysToFirstSaleOptions {
  readonly title: string;
  readonly rows: readonly DaysToFirstSalePoint[];
}

export const DAYS_TO_FIRST_SALE_DEFAULTS: DaysToFirstSaleOptions = {
  title: 'Days to first sale',
  rows: [
    {
      label: 'June',
      value: 19,
    },
    {
      label: 'July',
      value: 17,
    },
    {
      label: 'August',
      value: 14,
    },
    {
      label: 'September',
      value: 15,
    },
    {
      label: 'October',
      value: 11,
    },
  ],
};

/** Fills the gaps. */
export function readDaysToFirstSaleOptions(
  options: Partial<DaysToFirstSaleOptions> = {},
): DaysToFirstSaleOptions {
  return { ...DAYS_TO_FIRST_SALE_DEFAULTS, ...options };
}

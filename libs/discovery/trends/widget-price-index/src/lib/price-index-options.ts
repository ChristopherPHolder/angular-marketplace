/** One line in the studio. */
export interface PriceIndexPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface PriceIndexOptions {
  readonly title: string;
  readonly rows: readonly PriceIndexPoint[];
}

export const PRICE_INDEX_DEFAULTS: PriceIndexOptions = {
  title: 'What things cost this year',
  rows: [
    {
      label: 'January',
      value: 214,
    },
    {
      label: 'February',
      value: 209,
    },
    {
      label: 'March',
      value: 221,
    },
    {
      label: 'April',
      value: 236,
    },
    {
      label: 'May',
      value: 241,
    },
    {
      label: 'June',
      value: 228,
    },
  ],
};

/** Fills the gaps. */
export function readPriceIndexOptions(
  options: Partial<PriceIndexOptions> = {},
): PriceIndexOptions {
  return { ...PRICE_INDEX_DEFAULTS, ...options };
}

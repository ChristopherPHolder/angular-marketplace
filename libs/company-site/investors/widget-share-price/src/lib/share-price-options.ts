/** One line in the studio. */
export interface SharePricePoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface SharePriceOptions {
  readonly title: string;
  readonly rows: readonly SharePricePoint[];
}

export const SHARE_PRICE_DEFAULTS: SharePriceOptions = {
  title: 'Share price',
  rows: [
    {
      label: 'Jan',
      value: 24,
    },
    {
      label: 'Feb',
      value: 27,
    },
    {
      label: 'Mar',
      value: 26,
    },
    {
      label: 'Apr',
      value: 31,
    },
  ],
};

/** Fills the gaps. */
export function readSharePriceOptions(
  options: Partial<SharePriceOptions> = {},
): SharePriceOptions {
  return { ...SHARE_PRICE_DEFAULTS, ...options };
}

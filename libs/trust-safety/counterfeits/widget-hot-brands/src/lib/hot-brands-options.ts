/** One line in the studio. */
export interface HotBrandsPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface HotBrandsOptions {
  readonly title: string;
  readonly rows: readonly HotBrandsPoint[];
}

export const HOT_BRANDS_DEFAULTS: HotBrandsOptions = {
  title: 'Most imitated brands',
  rows: [
    {
      label: 'Sneaker makers',
      value: 142,
    },
    {
      label: 'Watchmakers',
      value: 97,
    },
    {
      label: 'Handbag houses',
      value: 76,
    },
    {
      label: 'Phone accessories',
      value: 63,
    },
  ],
};

/** Fills the gaps. */
export function readHotBrandsOptions(
  options: Partial<HotBrandsOptions> = {},
): HotBrandsOptions {
  return { ...HOT_BRANDS_DEFAULTS, ...options };
}

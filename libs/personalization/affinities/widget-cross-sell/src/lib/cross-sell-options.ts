/** One line in the studio. */
export interface CrossSellRecord {
  readonly bought: string;
  readonly also: string;
  readonly share: string;
}

/** What a market can choose about this widget. */
export interface CrossSellOptions {
  readonly title: string;
  readonly rows: readonly CrossSellRecord[];
}

export const CROSS_SELL_DEFAULTS: CrossSellOptions = {
  title: 'Cross sell',
  rows: [
    {
      bought: 'Bicycle',
      also: 'Lock',
      share: '46 %',
    },
    {
      bought: 'Camera',
      also: 'Memory card',
      share: '39 %',
    },
    {
      bought: 'Tent',
      also: 'Sleeping mat',
      share: '28 %',
    },
  ],
};

/** Fills the gaps. */
export function readCrossSellOptions(
  options: Partial<CrossSellOptions> = {},
): CrossSellOptions {
  return { ...CROSS_SELL_DEFAULTS, ...options };
}

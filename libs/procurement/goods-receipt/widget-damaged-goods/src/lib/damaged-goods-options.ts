/** One line in the studio. */
export interface DamagedGoodsStep {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface DamagedGoodsOptions {
  readonly title: string;
  readonly steps: readonly DamagedGoodsStep[];
}

export const DAMAGED_GOODS_DEFAULTS: DamagedGoodsOptions = {
  title: 'When goods arrive damaged',
  steps: [
    {
      title: 'Look at the parcel',
      text: 'Note any damage on the delivery note.',
    },
    {
      title: 'Take pictures',
      text: 'Of the box and of what is inside.',
    },
    {
      title: 'Report it',
      text: 'Within two days, with the order number.',
    },
  ],
};

/** Fills the gaps. */
export function readDamagedGoodsOptions(
  options: Partial<DamagedGoodsOptions> = {},
): DamagedGoodsOptions {
  return { ...DAMAGED_GOODS_DEFAULTS, ...options };
}

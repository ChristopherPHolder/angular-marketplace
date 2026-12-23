/** What a market can choose about this widget. */
export interface UnclassifiedGoodsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNCLASSIFIED_GOODS_DEFAULTS: UnclassifiedGoodsOptions = {
  title: 'Unclassified goods',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnclassifiedGoodsOptions(
  options: Partial<UnclassifiedGoodsOptions> = {},
): UnclassifiedGoodsOptions {
  const chosen = { ...UNCLASSIFIED_GOODS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

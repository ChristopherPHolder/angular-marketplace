/** What a market can choose about this widget. */
export interface PromotedSellersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PROMOTED_SELLERS_DEFAULTS: PromotedSellersOptions = {
  title: 'Promotions',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPromotedSellersOptions(
  options: Partial<PromotedSellersOptions> = {},
): PromotedSellersOptions {
  const chosen = { ...PROMOTED_SELLERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

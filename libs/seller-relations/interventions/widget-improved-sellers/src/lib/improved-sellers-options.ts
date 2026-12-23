/** What a market can choose about this widget. */
export interface ImprovedSellersOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const IMPROVED_SELLERS_DEFAULTS: ImprovedSellersOptions = {
  title: 'Sellers improved',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readImprovedSellersOptions(
  options: Partial<ImprovedSellersOptions> = {},
): ImprovedSellersOptions {
  return { ...IMPROVED_SELLERS_DEFAULTS, ...options };
}

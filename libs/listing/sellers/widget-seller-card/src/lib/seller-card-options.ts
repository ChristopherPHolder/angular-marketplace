/** What a market can choose about this widget. */
export interface SellerCardOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SELLER_CARD_DEFAULTS: SellerCardOptions = {
  title: 'Meet the seller',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readSellerCardOptions(
  options: Partial<SellerCardOptions> = {},
): SellerCardOptions {
  return { ...SELLER_CARD_DEFAULTS, ...options };
}

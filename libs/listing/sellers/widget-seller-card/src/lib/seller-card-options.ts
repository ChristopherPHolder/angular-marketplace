/** What a market can choose about this widget. */
export interface SellerCardOptions {
  readonly whenEmpty: 'hide' | 'say';
}

export const SELLER_CARD_DEFAULTS: SellerCardOptions = {
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readSellerCardOptions(
  options: Partial<SellerCardOptions> = {},
): SellerCardOptions {
  return { ...SELLER_CARD_DEFAULTS, ...options };
}

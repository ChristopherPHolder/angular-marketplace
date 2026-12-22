/** What a market can choose about this widget. */
export interface SellerCardOptions {
  readonly title: string;
}

export const SELLER_CARD_DEFAULTS: SellerCardOptions = {
  title: 'Meet the seller',
};

/** Fills the gaps. */
export function readSellerCardOptions(
  options: Partial<SellerCardOptions> = {},
): SellerCardOptions {
  return { ...SELLER_CARD_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface SellerBadgesOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SELLER_BADGES_DEFAULTS: SellerBadgesOptions = {
  title: 'Good to know about this seller',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readSellerBadgesOptions(
  options: Partial<SellerBadgesOptions> = {},
): SellerBadgesOptions {
  return { ...SELLER_BADGES_DEFAULTS, ...options };
}

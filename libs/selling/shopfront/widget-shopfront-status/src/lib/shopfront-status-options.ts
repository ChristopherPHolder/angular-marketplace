/** What a market can choose about this widget. */
export interface ShopfrontStatusOptions {
  readonly title: string;
  /** How many tips it gives at once. */
  readonly tips: number;
  /** What it does once nothing is missing. */
  readonly whenComplete: 'hide' | 'say';
}

export const SHOPFRONT_STATUS_DEFAULTS: ShopfrontStatusOptions = {
  title: 'Your shopfront',
  tips: 2,
  whenComplete: 'say',
};

/** Fills the gaps. */
export function readShopfrontStatusOptions(
  options: Partial<ShopfrontStatusOptions> = {},
): ShopfrontStatusOptions {
  return { ...SHOPFRONT_STATUS_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface ShopClosedSoonOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const SHOP_CLOSED_SOON_DEFAULTS: ShopClosedSoonOptions = {
  title: 'Going away?',
  text: 'Pause your listings and set a note, so buyers know when you are back.',
  link: 'Set up holidays',
  path: 'seller-success/holidays',
  canClose: true,
};

/** Fills the gaps. */
export function readShopClosedSoonOptions(
  options: Partial<ShopClosedSoonOptions> = {},
): ShopClosedSoonOptions {
  return { ...SHOP_CLOSED_SOON_DEFAULTS, ...options };
}

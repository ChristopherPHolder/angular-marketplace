/** What a market can choose about this widget. */
export interface PromoTileOptions {
  readonly label: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PROMO_TILE_DEFAULTS: PromoTileOptions = {
  label: 'Have a look',
  link: 'search/results',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readPromoTileOptions(
  options: Partial<PromoTileOptions> = {},
): PromoTileOptions {
  return { ...PROMO_TILE_DEFAULTS, ...options };
}

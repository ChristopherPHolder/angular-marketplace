/** What a market can choose about this widget. */
export interface PromoTileOptions {
  readonly count: number;
  readonly label: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PROMO_TILE_DEFAULTS: PromoTileOptions = {
  count: 4,
  label: 'Have a look',
  link: 'search/results',
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPromoTileOptions(
  options: Partial<PromoTileOptions> = {},
): PromoTileOptions {
  const chosen = { ...PROMO_TILE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(6, Math.max(2, chosen.count)),
  };
}

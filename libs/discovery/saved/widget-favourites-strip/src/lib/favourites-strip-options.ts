/** What a market can choose about this widget. */
export interface FavouritesStripOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FAVOURITES_STRIP_DEFAULTS: FavouritesStripOptions = {
  title: 'Your favourites',
  count: 6,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFavouritesStripOptions(
  options: Partial<FavouritesStripOptions> = {},
): FavouritesStripOptions {
  const chosen = { ...FAVOURITES_STRIP_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

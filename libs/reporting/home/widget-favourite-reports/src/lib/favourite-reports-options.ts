/** What a market can choose about this widget. */
export interface FavouriteReportsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FAVOURITE_REPORTS_DEFAULTS: FavouriteReportsOptions = {
  title: 'Favourite reports',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFavouriteReportsOptions(
  options: Partial<FavouriteReportsOptions> = {},
): FavouriteReportsOptions {
  const chosen = { ...FAVOURITE_REPORTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

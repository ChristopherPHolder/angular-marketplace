/** What a market can choose about this widget. */
export interface FavouritesTrendOptions {
  readonly title: string;
  readonly metric: 'favorites' | 'questions' | 'shares';
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const FAVOURITES_TREND_DEFAULTS: FavouritesTrendOptions = {
  title: 'What people do with your listings',
  metric: 'favorites',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readFavouritesTrendOptions(
  options: Partial<FavouritesTrendOptions> = {},
): FavouritesTrendOptions {
  return { ...FAVOURITES_TREND_DEFAULTS, ...options };
}

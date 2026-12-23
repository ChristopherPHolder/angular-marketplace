/** What a market can choose about this widget. */
export interface RatingBarOptions {
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RATING_BAR_DEFAULTS: RatingBarOptions = {
  link: '',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readRatingBarOptions(
  options: Partial<RatingBarOptions> = {},
): RatingBarOptions {
  return { ...RATING_BAR_DEFAULTS, ...options };
}

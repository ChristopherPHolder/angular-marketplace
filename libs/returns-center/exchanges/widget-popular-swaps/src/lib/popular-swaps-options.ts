/** What a market can choose about this widget. */
export interface PopularSwapsOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const POPULAR_SWAPS_DEFAULTS: PopularSwapsOptions = {
  title: 'Popular swaps',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPopularSwapsOptions(
  options: Partial<PopularSwapsOptions> = {},
): PopularSwapsOptions {
  return { ...POPULAR_SWAPS_DEFAULTS, ...options };
}

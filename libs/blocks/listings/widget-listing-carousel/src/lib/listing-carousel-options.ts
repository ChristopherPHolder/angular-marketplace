/** What a market can choose about this widget. */
export interface ListingCarouselOptions {
  readonly title: string;
  readonly show: 'newest' | 'most-wanted' | 'cheapest' | 'ending-soon';
  readonly category: string;
  readonly count: number;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LISTING_CAROUSEL_DEFAULTS: ListingCarouselOptions = {
  title: 'What people save most',
  show: 'most-wanted',
  category: '',
  count: 12,
  link: 'search/results',
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readListingCarouselOptions(
  options: Partial<ListingCarouselOptions> = {},
): ListingCarouselOptions {
  const chosen = { ...LISTING_CAROUSEL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(4, chosen.count)),
  };
}

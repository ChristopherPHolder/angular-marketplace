/** What a market can choose about this widget. */
export interface ListingGridOptions {
  readonly title: string;
  readonly show: 'newest' | 'most-wanted' | 'cheapest';
  readonly category: string;
  readonly count: number;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const LISTING_GRID_DEFAULTS: ListingGridOptions = {
  title: 'Worth a look',
  show: 'most-wanted',
  category: '',
  count: 8,
  link: 'search/results',
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readListingGridOptions(
  options: Partial<ListingGridOptions> = {},
): ListingGridOptions {
  const chosen = { ...LISTING_GRID_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(3, chosen.count)),
  };
}

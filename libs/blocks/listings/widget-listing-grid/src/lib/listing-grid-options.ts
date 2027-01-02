/** What a market can choose about this widget. */
export interface ListingGridOptions {
  readonly title: string;
  readonly show: 'newest' | 'most-wanted' | 'cheapest';
  readonly category: string;
  /** Only one kind of thing from the catalog, such as `kitchen`. */
  readonly type: string;
  readonly count: number;
  readonly link: string;
  /**
   * `with-facts` also says who sells it.
   * `with-chips` has a chip for every fact, and shows more of it right here.
   * `photo-first` has a large picture, and one line of facts.
   */
  readonly card: 'small' | 'with-facts' | 'with-chips' | 'photo-first';
  /** Of cards with chips or a large picture, where there is room. As many as fit with 0. */
  readonly columns: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LISTING_GRID_DEFAULTS: ListingGridOptions = {
  title: 'Worth a look',
  show: 'most-wanted',
  category: '',
  type: '',
  count: 8,
  link: 'search/results',
  card: 'small',
  columns: 0,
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
    columns: Math.min(6, Math.max(0, chosen.columns)),
  };
}

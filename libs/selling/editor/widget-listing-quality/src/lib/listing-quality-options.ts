/** What a market can choose about this widget. */
export interface ListingQualityOptions {
  readonly title: string;
  /** How many hints at most. */
  readonly most: number;
}

export const LISTING_QUALITY_DEFAULTS: ListingQualityOptions = {
  title: 'How good this listing is',
  most: 3,
};

/** Fills the gaps. */
export function readListingQualityOptions(
  options: Partial<ListingQualityOptions> = {},
): ListingQualityOptions {
  return { ...LISTING_QUALITY_DEFAULTS, ...options };
}

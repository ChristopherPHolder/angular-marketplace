/** What a market can choose about this widget. */
export interface ListingHeadingOptions {
  /** Says whether a private person or a business sells it. */
  readonly account: boolean;
  /** Says how many people had a look. */
  readonly views: boolean;
}

export const LISTING_HEADING_DEFAULTS: ListingHeadingOptions = {
  account: false,
  views: false,
};

/** Fills the gaps. */
export function readListingHeadingOptions(
  options: Partial<ListingHeadingOptions> = {},
): ListingHeadingOptions {
  return { ...LISTING_HEADING_DEFAULTS, ...options };
}

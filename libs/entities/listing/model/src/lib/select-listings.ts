import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Listing } from './listing';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_LISTING_SORT = '-publishedAt';

/** The words one is found by. */
export function listingWords(listing: Listing): string {
  return [
    listing.title,
    listing.description,
    listing.sellerName,
    listing.categoryName,
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectListings(
  listings: readonly Listing[],
  {
    text = '',
    sort = STANDARD_LISTING_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Listing> {
  const { items, total } = searchWithin(
    listings,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    {
      text: listingWords,
      values: (listing) => ({
        ...listing.attributes,
        ...listing.location,
        ...listing,
      }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}

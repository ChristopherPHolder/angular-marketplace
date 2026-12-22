import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Venue } from './venue';

/** From the start, unless asked otherwise. */
export const STANDARD_VENUE_SORT = 'name';

/** The words one is found by. */
export function venueWords(venue: Venue): string {
  return [venue.name, venue.city, venue.description].filter(Boolean).join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectVenues(
  venues: readonly Venue[],
  {
    text = '',
    sort = STANDARD_VENUE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Venue> {
  const { items, total } = searchWithin(
    venues,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: venueWords, values: (venue) => ({ ...venue }), pageSize },
  );
  return { items, total, page, pageSize };
}

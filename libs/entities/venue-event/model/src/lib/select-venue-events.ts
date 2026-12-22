import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { VenueEvent } from './venue-event';

/** From the start, unless asked otherwise. */
export const STANDARD_VENUE_EVENT_SORT = 'startsAt';

/** The words one is found by. */
export function venueEventWords(venueEvent: VenueEvent): string {
  return [venueEvent.title, venueEvent.subtitle, venueEvent.venueName]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectVenueEvents(
  venueEvents: readonly VenueEvent[],
  {
    text = '',
    sort = STANDARD_VENUE_EVENT_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<VenueEvent> {
  const { items, total } = searchWithin(
    venueEvents,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    {
      text: venueEventWords,
      values: (venueEvent) => ({ ...venueEvent }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}

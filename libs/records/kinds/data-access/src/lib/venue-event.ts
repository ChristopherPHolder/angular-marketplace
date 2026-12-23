import {
  VenueEventLoader,
  VenueEventRepository,
} from '@marketplace/entities/venue-event/data-access';
import {
  VENUE_EVENT_KIND_OPTIONS,
  VENUE_EVENT_STATUSES,
  VenueEvent,
  venueEventTitle,
} from '@marketplace/entities/venue-event/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load events, and what is worth knowing about each. */
export const venueEventData = recordData<VenueEvent>({
  loader: VenueEventLoader,
  repository: VenueEventRepository,
  label: 'Event',
  failed: 'We couldn’t load the events',
  titleOf: venueEventTitle,
  sort: 'startsAt',
  statuses: VENUE_EVENT_STATUSES,
  choices: { status: VENUE_EVENT_STATUSES, kind: VENUE_EVENT_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'revenue', label: 'Income', kind: 'money' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
  ],
});

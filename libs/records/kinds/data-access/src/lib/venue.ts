import {
  VenueLoader,
  VenueRepository,
} from '@marketplace/entities/venue/data-access';
import {
  VENUE_KIND_OPTIONS,
  VENUE_STATUSES,
  Venue,
  venueTitle,
} from '@marketplace/entities/venue/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load halls, and what is worth knowing about each. */
export const venueData = recordData<Venue>({
  loader: VenueLoader,
  repository: VenueRepository,
  label: 'Hall',
  failed: 'We couldn’t load the halls',
  titleOf: venueTitle,
  sort: 'name',
  statuses: VENUE_STATUSES,
  choices: { status: VENUE_STATUSES, kind: VENUE_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'updatedAt', label: 'Updated', kind: 'date' },
  ],
});

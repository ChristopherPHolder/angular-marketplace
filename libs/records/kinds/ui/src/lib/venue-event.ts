import {
  VenueEventCard,
  VenueEventHighlight,
  VenueEventInspector,
  VenueEventLabel,
  VenueEventRow,
  VenueEventTile,
  VenueEventWays,
} from '@marketplace/entities/venue-event/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws events. */
export const venueEventViews: RecordViews = {
  input: 'venueEvent',
  inputs: 'venueEvents',
  ways: VenueEventWays,
  row: VenueEventRow,
  card: VenueEventCard,
  label: VenueEventLabel,
  inspector: VenueEventInspector,
  looks: [VenueEventLabel, VenueEventHighlight, VenueEventCard, VenueEventTile],
};

import {
  VenueCard,
  VenueHighlight,
  VenueInspector,
  VenueLabel,
  VenueRow,
  VenueWays,
} from '@marketplace/entities/venue/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws halls. */
export const venueViews: RecordViews = {
  input: 'venue',
  inputs: 'venues',
  ways: VenueWays,
  row: VenueRow,
  card: VenueCard,
  label: VenueLabel,
  inspector: VenueInspector,
  looks: [VenueLabel, VenueHighlight, VenueCard],
};

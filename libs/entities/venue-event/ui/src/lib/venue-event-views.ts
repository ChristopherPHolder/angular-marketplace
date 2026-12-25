import { KindViews } from '@marketplace/core/kinds/util';
import {
  VenueEvent,
  VENUE_EVENT_KIND,
} from '@marketplace/entities/venue-event/model';
import { VenueEventHighlight } from './venue-event-highlight/venue-event-highlight';

/** What only events have, for the views and pages that all kinds share. */
export const VENUE_EVENT_VIEWS: KindViews<VenueEvent> = {
  kind: VENUE_EVENT_KIND,
  highlight: VenueEventHighlight,
};

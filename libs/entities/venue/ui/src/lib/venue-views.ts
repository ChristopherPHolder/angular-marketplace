import { KindViews } from '@marketplace/core/kinds/util';
import { Venue, VENUE_KIND } from '@marketplace/entities/venue/model';
import { VenueHighlight } from './venue-highlight/venue-highlight';

/** What only halls have, for the views and pages that all kinds share. */
export const VENUE_VIEWS: KindViews<Venue> = {
  kind: VENUE_KIND,
  highlight: VenueHighlight,
};

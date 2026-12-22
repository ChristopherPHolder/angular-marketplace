import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  VENUE_EVENT_KIND_OPTIONS,
  VenueEvent,
  venueEventOption,
} from '@marketplace/entities/venue-event/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VenueEventLabel } from '../venue-event-label/venue-event-label';
import { VenueEventTitlePipe } from '../venue-event-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-venue-event-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    TextPipe,
    VenueEventLabel,
    VenueEventTitlePipe,
  ],
  templateUrl: './venue-event-row.html',
  styleUrl: './venue-event-row.scss',
})
export class VenueEventRow {
  readonly venueEvent = input.required<VenueEvent>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    venueEventOption(VENUE_EVENT_KIND_OPTIONS, this.venueEvent().kind),
  );
}

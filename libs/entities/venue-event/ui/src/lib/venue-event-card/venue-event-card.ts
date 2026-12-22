import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VenueEventHighlight } from '../venue-event-highlight/venue-event-highlight';
import { VenueEventLabel } from '../venue-event-label/venue-event-label';
import { VenueEventTitlePipe } from '../venue-event-title-pipe';

/** Event for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-venue-event-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    TextPipe,
    VenueEventHighlight,
    VenueEventLabel,
    VenueEventTitlePipe,
  ],
  templateUrl: './venue-event-card.html',
  styleUrl: './venue-event-card.scss',
})
export class VenueEventCard {
  readonly venueEvent = input.required<VenueEvent>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

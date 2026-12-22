import { Component, input } from '@angular/core';
import { DatePipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VenueEventTitlePipe } from '../venue-event-title-pipe';

/** A small square for a shelf or a dashboard: the picture with its name on it. */
@Component({
  selector: 'entity-venue-event-tile',
  imports: [CardLink, DatePipe, Image, MarketLink, VenueEventTitlePipe],
  templateUrl: './venue-event-tile.html',
  styleUrl: './venue-event-tile.scss',
})
export class VenueEventTile {
  readonly venueEvent = input.required<VenueEvent>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

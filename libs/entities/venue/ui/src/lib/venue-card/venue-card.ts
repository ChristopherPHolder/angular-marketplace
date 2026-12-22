import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Venue } from '@marketplace/entities/venue/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VenueHighlight } from '../venue-highlight/venue-highlight';
import { VenueLabel } from '../venue-label/venue-label';
import { VenueTitlePipe } from '../venue-title-pipe';

/** Hall for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-venue-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    TextPipe,
    VenueHighlight,
    VenueLabel,
    VenueTitlePipe,
  ],
  templateUrl: './venue-card.html',
  styleUrl: './venue-card.scss',
})
export class VenueCard {
  readonly venue = input.required<Venue>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

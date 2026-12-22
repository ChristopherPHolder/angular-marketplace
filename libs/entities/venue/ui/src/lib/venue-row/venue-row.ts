import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  VENUE_KIND_OPTIONS,
  Venue,
  venueOption,
} from '@marketplace/entities/venue/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VenueLabel } from '../venue-label/venue-label';
import { VenueTitlePipe } from '../venue-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-venue-row',
  imports: [
    Badge,
    CardLink,
    Image,
    MarketLink,
    NumberPipe,
    TextPipe,
    VenueLabel,
    VenueTitlePipe,
  ],
  templateUrl: './venue-row.html',
  styleUrl: './venue-row.scss',
})
export class VenueRow {
  readonly venue = input.required<Venue>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    venueOption(VENUE_KIND_OPTIONS, this.venue().kind),
  );
}

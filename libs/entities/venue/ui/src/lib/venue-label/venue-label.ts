import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  VENUE_STATUSES,
  Venue,
  venueOption,
} from '@marketplace/entities/venue/model';

/** Where it stands, in a word and a color: draft, open, closed. */
@Component({
  selector: 'entity-venue-label',
  imports: [Badge, TextPipe],
  templateUrl: './venue-label.html',
  styleUrl: './venue-label.scss',
})
export class VenueLabel {
  readonly venue = input.required<Venue>();

  protected readonly status = computed(() =>
    venueOption(VENUE_STATUSES, this.venue().status),
  );
}

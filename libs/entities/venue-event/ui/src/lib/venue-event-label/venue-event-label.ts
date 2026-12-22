import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  VENUE_EVENT_STATUSES,
  VenueEvent,
  venueEventOption,
} from '@marketplace/entities/venue-event/model';

/** Where it stands, in a word and a color: draft, announced, on sale, not on sale right now, over, cancelled. */
@Component({
  selector: 'entity-venue-event-label',
  imports: [Badge, TextPipe],
  templateUrl: './venue-event-label.html',
  styleUrl: './venue-event-label.scss',
})
export class VenueEventLabel {
  readonly venueEvent = input.required<VenueEvent>();

  protected readonly status = computed(() =>
    venueEventOption(VENUE_EVENT_STATUSES, this.venueEvent().status),
  );
}

import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  VENUE_STATUSES,
  Venue,
  nextVenueStatuses,
} from '@marketplace/entities/venue/model';

/** Every status one hall can have, where it is now and what may come next. */
@Component({
  selector: 'entity-venue-flow',
  imports: [TextPipe],
  templateUrl: './venue-flow.html',
  styleUrl: './venue-flow.scss',
})
export class VenueFlow {
  readonly venue = input.required<Venue>();

  protected readonly looking = linkedSignal(() => this.venue().status);
  protected readonly steps = computed(() => {
    const next = nextVenueStatuses(this.venue());
    return VENUE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.venue().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextVenueStatuses({ ...this.venue(), status: this.looking() });
    return VENUE_STATUSES.filter(({ value }) => next.includes(value));
  });
}

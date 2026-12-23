import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  VENUE_EVENT_STATUSES,
  VenueEvent,
  nextVenueEventStatuses,
} from '@marketplace/entities/venue-event/model';

/** Every status one event can have, where it is now and what may come next. */
@Component({
  selector: 'entity-venue-event-flow',
  imports: [TextPipe],
  templateUrl: './venue-event-flow.html',
  styleUrl: './venue-event-flow.scss',
})
export class VenueEventFlow {
  readonly venueEvent = input.required<VenueEvent>();

  protected readonly looking = linkedSignal(() => this.venueEvent().status);
  protected readonly steps = computed(() => {
    const next = nextVenueEventStatuses(this.venueEvent());
    return VENUE_EVENT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.venueEvent().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextVenueEventStatuses({
      ...this.venueEvent(),
      status: this.looking(),
    });
    return VENUE_EVENT_STATUSES.filter(({ value }) => next.includes(value));
  });
}

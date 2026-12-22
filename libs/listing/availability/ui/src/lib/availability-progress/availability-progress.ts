import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  Timeline,
  TimelineItem,
  TimelineState,
} from '@marketplace/design-system/timeline';
import {
  BOOKING_STATUSES,
  BookingStatus,
  bookingOption,
} from '@marketplace/entities/booking/model';

/** The usual way. Everything else is a way out of it. */
const WAY: readonly BookingStatus[] = ['requested', 'confirmed', 'completed'];

const stateOf = (index: number, current: number): TimelineState =>
  index < current ? 'done' : index === current ? 'current' : 'upcoming';

/** How far one is on its usual way from “Requested” to “Completed”. */
@Component({
  selector: 'listing-availability-progress',
  imports: [Badge, TextPipe, Timeline, TimelineItem],
  template: `@if (isOnTheWay()) {
      <ds-timeline [label]="'Progress' | text" orientation="horizontal">
        @for (stop of stops(); track stop.value) {
          <ds-timeline-item
            [heading]="stop.label | text"
            [state]="stop.state"
          />
        }
      </ds-timeline>
    } @else {
      <ds-badge [tone]="current().tone">{{ current().label | text }}</ds-badge>
    }`,
})
export class AvailabilityProgress {
  readonly status = input.required<BookingStatus>();

  protected readonly current = computed(() =>
    bookingOption(BOOKING_STATUSES, this.status()),
  );
  protected readonly isOnTheWay = computed(() => WAY.includes(this.status()));
  protected readonly stops = computed(() => {
    const at = WAY.indexOf(this.status());
    return WAY.map((status, index) => ({
      ...bookingOption(BOOKING_STATUSES, status),
      state: stateOf(index, at),
    }));
  });
}

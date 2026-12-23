import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  BOOKING_STATUSES,
  Booking,
  nextBookingStatuses,
} from '@marketplace/entities/booking/model';

/** Every status one booking can have, where it is now and what may come next. */
@Component({
  selector: 'entity-booking-flow',
  imports: [TextPipe],
  templateUrl: './booking-flow.html',
  styleUrl: './booking-flow.scss',
})
export class BookingFlow {
  readonly booking = input.required<Booking>();

  protected readonly looking = linkedSignal(() => this.booking().status);
  protected readonly steps = computed(() => {
    const next = nextBookingStatuses(this.booking());
    return BOOKING_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.booking().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextBookingStatuses({
      ...this.booking(),
      status: this.looking(),
    });
    return BOOKING_STATUSES.filter(({ value }) => next.includes(value));
  });
}

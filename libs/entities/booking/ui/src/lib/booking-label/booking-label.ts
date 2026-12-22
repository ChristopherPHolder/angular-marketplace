import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  BOOKING_STATUSES,
  Booking,
  bookingOption,
} from '@marketplace/entities/booking/model';

/** Where it stands, in a word and a color: requested, confirmed, completed, declined, cancelled, nobody came. */
@Component({
  selector: 'entity-booking-label',
  imports: [Badge, TextPipe],
  templateUrl: './booking-label.html',
  styleUrl: './booking-label.scss',
})
export class BookingLabel {
  readonly booking = input.required<Booking>();

  protected readonly status = computed(() =>
    bookingOption(BOOKING_STATUSES, this.booking().status),
  );
}

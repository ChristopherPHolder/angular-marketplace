import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Booking, bookingNights } from '@marketplace/entities/booking/model';

/** What people look for in a booking. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-booking-highlight',
  imports: [DatePipe, Icon, NumberPipe, TextPipe],
  templateUrl: './booking-highlight.html',
  styleUrl: './booking-highlight.scss',
})
export class BookingHighlight {
  readonly booking = input.required<Booking>();

  protected readonly nights = computed(() => bookingNights(this.booking()));
}

import { Pipe, PipeTransform } from '@angular/core';
import { Booking, bookingTitle } from '@marketplace/entities/booking/model';

/** What it is called: `{{ booking | bookingTitle }}`. Nothing while there is none. */
@Pipe({ name: 'bookingTitle' })
export class BookingTitlePipe implements PipeTransform {
  transform(booking: Booking | null | undefined): string {
    return booking ? bookingTitle(booking) : '';
  }
}

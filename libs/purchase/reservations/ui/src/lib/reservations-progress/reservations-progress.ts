import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  BOOKING_STATUSES,
  BookingStatus,
} from '@marketplace/entities/booking/model';

const WAY: readonly BookingStatus[] = ['requested', 'confirmed', 'completed'];

/** How far one is on its usual way from “Requested” to “Completed”. */
@Component({
  selector: 'purchase-reservations-progress',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="status()"
    [statuses]="statuses"
    [way]="way"
  />`,
})
export class ReservationsProgress {
  readonly status = input.required<BookingStatus>();

  protected readonly statuses = BOOKING_STATUSES;
  protected readonly way = WAY;
}

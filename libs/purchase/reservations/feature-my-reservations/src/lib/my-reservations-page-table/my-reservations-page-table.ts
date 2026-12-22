import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  BOOKING_KIND_OPTIONS,
  Booking,
} from '@marketplace/entities/booking/model';
import { BookingLabel } from '@marketplace/entities/booking/ui';
import { MyReservationsPageItem } from '../my-reservations-page-item/my-reservations-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'purchase-my-reservations-page-table',
  imports: [
    BookingLabel,
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    MyReservationsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './my-reservations-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class MyReservationsPageTable {
  readonly items = input.required<readonly Booking[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = BOOKING_KIND_OPTIONS;
}

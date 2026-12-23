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
import { WebinarsPageItem } from '../webinars-page-item/webinars-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'learning-webinars-page-table',
  imports: [
    BookingLabel,
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
    WebinarsPageItem,
  ],
  templateUrl: './webinars-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class WebinarsPageTable {
  readonly items = input.required<readonly Booking[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = BOOKING_KIND_OPTIONS;
}

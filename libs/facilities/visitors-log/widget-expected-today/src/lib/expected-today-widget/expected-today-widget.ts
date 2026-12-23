import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { BOOKING_KIND_OPTIONS } from '@marketplace/entities/booking/model';
import {
  BookingLabel,
  BookingTitlePipe,
} from '@marketplace/entities/booking/ui';
import { VisitorsLogStore } from '@marketplace/facilities/visitors-log/data-access';
import {
  ExpectedTodayOptions,
  readExpectedTodayOptions,
} from '../expected-today-options';

/** Visits that are agreed. */
@Component({
  selector: 'facilities-expected-today-widget',
  imports: [
    BookingLabel,
    BookingTitlePipe,
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './expected-today-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((bookings.hasValue() && !bookings.value().items.length))`,
  },
})
export class ExpectedTodayWidget {
  private readonly widget = injectWidget<ExpectedTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VisitorsLogStore);
  protected readonly options = readExpectedTodayOptions(this.widget.options);
  protected readonly bookings = this.store.bookings(() => ({
    sort: 'startsAt',
    filters: { status: 'confirmed' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = BOOKING_KIND_OPTIONS;
}

import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BookingRow } from '@marketplace/entities/booking/ui';
import { HomeStore } from '@marketplace/field-service/home/data-access';
import {
  VisitHistoryOptions,
  readVisitHistoryOptions,
} from '../visit-history-options';

/** Visits that are done. */
@Component({
  selector: 'field-service-visit-history-widget',
  imports: [
    Arrangement,
    BookingRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './visit-history-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((bookings.hasValue() && !bookings.value().items.length))`,
  },
})
export class VisitHistoryWidget {
  private readonly widget = injectWidget<VisitHistoryOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readVisitHistoryOptions(this.widget.options);
  protected readonly bookings = this.store.list(() => ({
    sort: '-startsAt',
    filters: { status: 'completed' },
    pageSize: this.options.count,
  }));
}

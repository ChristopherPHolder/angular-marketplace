import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BookingRow } from '@marketplace/entities/booking/ui';
import { DispatchStore } from '@marketplace/field-service/dispatch/data-access';
import { GapsTodayOptions, readGapsTodayOptions } from '../gaps-today-options';

/** Requests that can fill a gap. */
@Component({
  selector: 'field-service-gaps-today-widget',
  imports: [
    Arrangement,
    BookingRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './gaps-today-widget.html',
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
export class GapsTodayWidget {
  private readonly widget = injectWidget<GapsTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DispatchStore);
  protected readonly options = readGapsTodayOptions(this.widget.options);
  protected readonly bookings = this.store.bookings(() => ({
    sort: 'startsAt',
    filters: { status: 'requested' },
    pageSize: this.options.count,
  }));
}

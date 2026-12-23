import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BookingRow } from '@marketplace/entities/booking/ui';
import { AvailabilityCalendarStore } from '@marketplace/rentals/availability-calendar/data-access';
import { ConflictsOptions, readConflictsOptions } from '../conflicts-options';

/** Requests that wait because the time may be taken. */
@Component({
  selector: 'rentals-conflicts-widget',
  imports: [
    Arrangement,
    BookingRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './conflicts-widget.html',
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
export class ConflictsWidget {
  private readonly widget = injectWidget<ConflictsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AvailabilityCalendarStore);
  protected readonly options = readConflictsOptions(this.widget.options);
  protected readonly bookings = this.store.list(() => ({
    sort: 'startsAt',
    filters: { status: 'requested' },
    pageSize: this.options.count,
  }));
}

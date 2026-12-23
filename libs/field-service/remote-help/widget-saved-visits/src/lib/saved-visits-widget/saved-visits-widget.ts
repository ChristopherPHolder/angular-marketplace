import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BookingRow } from '@marketplace/entities/booking/ui';
import { RemoteHelpStore } from '@marketplace/field-service/remote-help/data-access';
import {
  SavedVisitsOptions,
  readSavedVisitsOptions,
} from '../saved-visits-options';

/** Visits that were called off because help came on screen. */
@Component({
  selector: 'field-service-saved-visits-widget',
  imports: [
    Arrangement,
    BookingRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './saved-visits-widget.html',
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
export class SavedVisitsWidget {
  private readonly widget = injectWidget<SavedVisitsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RemoteHelpStore);
  protected readonly options = readSavedVisitsOptions(this.widget.options);
  protected readonly bookings = this.store.bookings(() => ({
    sort: 'startsAt',
    filters: { status: 'cancelled' },
    pageSize: this.options.count,
  }));
}

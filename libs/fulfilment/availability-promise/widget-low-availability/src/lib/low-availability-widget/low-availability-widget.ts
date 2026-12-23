import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StockItemRow } from '@marketplace/entities/stock-item/ui';
import { AvailabilityPromiseStore } from '@marketplace/fulfilment/availability-promise/data-access';
import {
  LowAvailabilityOptions,
  readLowAvailabilityOptions,
} from '../low-availability-options';

/** What is almost gone. */
@Component({
  selector: 'fulfilment-low-availability-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    StockItemRow,
    TextPipe,
  ],
  templateUrl: './low-availability-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stockItems.hasValue() && !stockItems.value().items.length))`,
  },
})
export class LowAvailabilityWidget {
  private readonly widget = injectWidget<LowAvailabilityOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AvailabilityPromiseStore);
  protected readonly options = readLowAvailabilityOptions(this.widget.options);
  protected readonly stockItems = this.store.list(() => ({
    sort: 'quantity',
    filters: { status: 'available' },
    pageSize: this.options.count,
  }));
}

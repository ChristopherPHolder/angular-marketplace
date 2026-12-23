import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ShipmentRow } from '@marketplace/entities/shipment/ui';
import { GoodsReceiptStore } from '@marketplace/procurement/goods-receipt/data-access';
import {
  ArrivingTodayOptions,
  readArrivingTodayOptions,
} from '../arriving-today-options';

/** Deliveries to take in, the earliest first. */
@Component({
  selector: 'procurement-arriving-today-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    ShipmentRow,
    TextPipe,
  ],
  templateUrl: './arriving-today-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((shipments.hasValue() && !shipments.value().items.length))`,
  },
})
export class ArrivingTodayWidget {
  private readonly widget = injectWidget<ArrivingTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GoodsReceiptStore);
  protected readonly options = readArrivingTodayOptions(this.widget.options);
  protected readonly shipments = this.store.list(() => ({
    sort: 'expectedAt',
    filters: { status: 'out-for-delivery' },
    pageSize: this.options.count,
  }));
}

import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReceivingStore } from '@marketplace/warehouse/receiving/data-access';
import { ArrivalsTodayCompactRows } from '../arrivals-today-compact-rows/arrivals-today-compact-rows';
import {
  ArrivalsTodayOptions,
  readArrivalsTodayOptions,
} from '../arrivals-today-options';
import { ArrivalsTodayTable } from '../arrivals-today-table/arrivals-today-table';

/** Goods that are on their way, the next first. */
@Component({
  selector: 'warehouse-arrivals-today-widget',
  imports: [
    ArrivalsTodayCompactRows,
    ArrivalsTodayTable,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './arrivals-today-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((purchaseOrders.hasValue() && !purchaseOrders.value().items.length))`,
  },
})
export class ArrivalsTodayWidget {
  private readonly widget = injectWidget<ArrivalsTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReceivingStore);
  protected readonly design = this.widget.design ?? 'compact-rows';
  protected readonly options = readArrivalsTodayOptions(this.widget.options);
  protected readonly purchaseOrders = this.store.list(() => ({
    sort: 'expectedAt',
    filters: { status: 'ordered' },
    pageSize: this.options.count,
  }));
}

import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderRow } from '@marketplace/entities/order/ui';
import { PickingStore } from '@marketplace/warehouse/picking/data-access';
import {
  WaitingPicksOptions,
  readWaitingPicksOptions,
} from '../waiting-picks-options';

/** Paid orders that nobody has picked yet, the oldest first. */
@Component({
  selector: 'warehouse-waiting-picks-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    OrderRow,
    TextPipe,
  ],
  templateUrl: './waiting-picks-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((orders.hasValue() && !orders.value().items.length))`,
  },
})
export class WaitingPicksWidget {
  private readonly widget = injectWidget<WaitingPicksOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PickingStore);
  protected readonly options = readWaitingPicksOptions(this.widget.options);
  protected readonly orders = this.store.orders(() => ({
    sort: 'placedAt',
    filters: { status: 'paid' },
    pageSize: this.options.count,
  }));
}

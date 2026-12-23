import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderRow } from '@marketplace/entities/order/ui';
import { RedemptionsStore } from '@marketplace/rewards/redemptions/data-access';
import { PendingOptions, readPendingOptions } from '../pending-options';

/** Orders paid with points that wait. */
@Component({
  selector: 'rewards-pending-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    OrderRow,
    TextPipe,
  ],
  templateUrl: './pending-widget.html',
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
export class PendingWidget {
  private readonly widget = injectWidget<PendingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RedemptionsStore);
  protected readonly options = readPendingOptions(this.widget.options);
  protected readonly orders = this.store.list(() => ({
    sort: 'placedAt',
    filters: { status: 'placed' },
    pageSize: this.options.count,
  }));
}

import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderRow } from '@marketplace/entities/order/ui';
import { HomeStore } from '@marketplace/procurement/home/data-access';
import {
  MyOpenPurchasesOptions,
  readMyOpenPurchasesOptions,
} from '../my-open-purchases-options';

/** Orders somebody placed that have not arrived. */
@Component({
  selector: 'procurement-my-open-purchases-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    OrderRow,
    TextPipe,
  ],
  templateUrl: './my-open-purchases-widget.html',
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
export class MyOpenPurchasesWidget {
  private readonly widget = injectWidget<MyOpenPurchasesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  private readonly session = inject(Session);
  protected readonly options = readMyOpenPurchasesOptions(this.widget.options);
  protected readonly orders = this.store.orders(() => ({
    sort: '-placedAt',
    filters: { status: 'shipped', buyerId: this.session.user()?.id ?? '' },
    pageSize: this.options.count,
  }));
}

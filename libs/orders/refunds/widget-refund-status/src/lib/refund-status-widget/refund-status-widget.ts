import { Component, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { RefundsStore } from '@marketplace/orders/refunds/data-access';
import {
  RefundStatusOptions,
  readRefundStatusOptions,
} from '../refund-status-options';
import { RefundStatusView } from '../refund-status-view/refund-status-view';

/** Where the money is that comes back to somebody, for the order on the page or the newest one. */
@Component({
  selector: 'orders-refund-status-widget',
  imports: [RefundStatusView, WidgetFrame],
  template: `
    <core-widget-frame
      [of]="payments"
      [heading]="label ? '' : options.title"
      [isEmpty]="payments.hasValue() && !payments.value().items.length"
      empty="No money is on its way back to you"
      [whenEmpty]="options.whenEmpty"
      failure="We couldn’t load the payments"
      like="card"
    >
      <ng-template>
        <orders-refund-status-view [one]="payments.value()!.items[0]" />
      </ng-template>
    </core-widget-frame>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class RefundStatusWidget {
  private readonly widget = injectWidget<RefundStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RefundsStore);
  protected readonly options = readRefundStatusOptions(this.widget.options);
  private readonly orderId = this.widget.context['orderId'];
  protected readonly payments = this.store.list(() => ({
    sort: '-createdAt',
    filters: {
      status: 'refunded,partly-refunded',
      ...(this.orderId && { orderId: this.orderId }),
    },
    pageSize: 1,
  }));
}

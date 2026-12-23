import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RefundsStore } from '@marketplace/orders/refunds/data-access';
import {
  RefundStatusOptions,
  readRefundStatusOptions,
} from '../refund-status-options';
import { RefundStatusView } from '../refund-status-view/refund-status-view';

/** Where the money is that comes back to somebody. */
@Component({
  selector: 'orders-refund-status-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, RefundStatusView, TextPipe],
  template: `@if (payments.hasValue()) {
      @if (!payments.value().items.length) {
        <ds-empty-state
          [heading]="'No money is on its way back to you' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <orders-refund-status-view [one]="payments.value().items[0]" />
      }
    } @else if (payments.error()) {
      <core-error-message
        message="We couldn’t load the payments"
        (retry)="payments.reload()"
      />
    } @else {
      <ds-loading-state like="card" [label]="'Loading' | text" />
    }`,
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
    '[hidden]': `options.whenEmpty === 'hide' && ((payments.hasValue() && !payments.value().items.length))`,
  },
})
export class RefundStatusWidget {
  private readonly widget = injectWidget<RefundStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RefundsStore);
  protected readonly options = readRefundStatusOptions(this.widget.options);
  /** On the page of an order, only its own. */
  private readonly orderId = this.widget.context['orderId'];
  protected readonly payments = this.store.list(() => ({
    sort: '-createdAt',
    filters: {
      status: 'refunded',
      ...(this.orderId && { orderId: this.orderId }),
    },
    pageSize: 1,
  }));
}

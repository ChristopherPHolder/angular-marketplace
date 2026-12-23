import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HandoverStore } from '@marketplace/orders/handover/data-access';
import {
  HandoverStatusOptions,
  readHandoverStatusOptions,
} from '../handover-status-options';
import { HandoverStatusView } from '../handover-status-view/handover-status-view';

/** For what people fetch themselves: what is left to do until it is theirs. */
@Component({
  selector: 'orders-handover-status-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    HandoverStatusView,
    LoadingState,
    TextPipe,
  ],
  template: `@if (orders.hasValue()) {
      @if (!orders.value().items.length) {
        <ds-empty-state
          [heading]="'You have nothing to pick up' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <orders-handover-status-view [one]="orders.value().items[0]" />
      }
    } @else if (orders.error()) {
      <core-error-message
        message="We couldn’t load the orders"
        (retry)="orders.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((orders.hasValue() && !orders.value().items.length))`,
  },
})
export class HandoverStatusWidget {
  private readonly widget = injectWidget<HandoverStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HandoverStore);
  protected readonly options = readHandoverStatusOptions(this.widget.options);
  /** On the page of an order, only that one. */
  private readonly orderId = this.widget.context['orderId'];
  protected readonly orders = this.store.list(() => ({
    sort: '-placedAt',
    filters: {
      deliveryMode: 'pickup',
      ...(this.orderId && { id: this.orderId }),
    },
    pageSize: 1,
  }));
}

import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DeliveryStore } from '@marketplace/orders/delivery/data-access';
import {
  DeliveryEstimateOptions,
  readDeliveryEstimateOptions,
} from '../delivery-estimate-options';
import { DeliveryEstimateView } from '../delivery-estimate-view/delivery-estimate-view';

/** When the next parcel comes, and where it is until then. */
@Component({
  selector: 'orders-delivery-estimate-widget',
  imports: [
    DeliveryEstimateView,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  template: `@if (shipments.hasValue()) {
      @if (!shipments.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing is on its way to you' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <orders-delivery-estimate-view [one]="shipments.value().items[0]" />
      }
    } @else if (shipments.error()) {
      <core-error-message
        message="We couldn’t load the deliveries"
        (retry)="shipments.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((shipments.hasValue() && !shipments.value().items.length))`,
  },
})
export class DeliveryEstimateWidget {
  private readonly widget = injectWidget<DeliveryEstimateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DeliveryStore);
  protected readonly options = readDeliveryEstimateOptions(this.widget.options);
  /** On the page of an order, only what belongs to it. */
  private readonly orderId = this.widget.context['orderId'];
  protected readonly shipments = this.store.list(() => ({
    sort: '-sentAt',
    filters: {
      direction: 'outbound',
      ...(this.orderId && { orderId: this.orderId }),
    },
    pageSize: 1,
  }));
}

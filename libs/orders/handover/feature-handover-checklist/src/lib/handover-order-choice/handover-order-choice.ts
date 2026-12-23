import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderChoice } from '@marketplace/entities/order/ui';
import { HandoverStore } from '@marketplace/orders/handover/data-access';

/** What somebody still has to pick up, for whoever comes without an order. */
@Component({
  selector: 'orders-handover-order-choice',
  imports: [EmptyState, ErrorMessage, LoadingState, OrderChoice, TextPipe],
  template: `@if (orders.hasValue()) {
      @if (orders.value().items.length) {
        <entity-order-choice
          path="orders/handover"
          [orders]="orders.value().items"
        />
      } @else {
        <ds-empty-state
          icon="package"
          [level]="2"
          [heading]="'You have nothing to pick up' | text"
        >
          <p>
            {{
              'This list is for what you fetch yourself, such as a car or a cupboard.'
                | text
            }}
          </p>
        </ds-empty-state>
      }
    } @else if (orders.error()) {
      <core-error-message
        message="We couldn’t load the orders"
        (retry)="orders.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
})
export class HandoverOrderChoice {
  protected readonly orders = inject(HandoverStore).list(() => ({
    filters: { deliveryMode: 'pickup', status: 'paid,preparing,ready' },
    pageSize: 50,
  }));
}

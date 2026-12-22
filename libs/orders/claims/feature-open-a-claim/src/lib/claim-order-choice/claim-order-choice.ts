import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OrderChoice } from '@marketplace/entities/order/ui';
import { ClaimsStore } from '@marketplace/orders/claims/data-access';
import { problemsWith } from '@marketplace/orders/claims/util';

/** The orders something can be wrong with, for whoever comes without one. */
@Component({
  selector: 'orders-claim-order-choice',
  imports: [EmptyState, ErrorMessage, LoadingState, OrderChoice, TextPipe],
  template: `@if (orders.hasValue()) {
      @if (choices().length) {
        <entity-order-choice
          path="orders/claims/open-a-claim"
          [orders]="choices()"
        />
      } @else {
        <ds-empty-state
          icon="package"
          [level]="2"
          [heading]="'Nothing to report yet' | text"
        >
          <p>
            {{
              'As soon as you paid for something, you can tell us here what went wrong with it.'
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
export class ClaimOrderChoice {
  protected readonly orders = inject(ClaimsStore).orders(() => ({
    pageSize: 50,
  }));
  protected readonly choices = computed(() =>
    (this.orders.hasValue() ? this.orders.value().items : []).filter(
      (order) => problemsWith(order).length,
    ),
  );
}

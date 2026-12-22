import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Order } from '@marketplace/entities/order/model';
import { OrderChoice } from '@marketplace/entities/order/ui';
import { ReturnsStore } from '@marketplace/orders/returns/data-access';
import { returnWindowOf } from '@marketplace/orders/returns/util';

/** The orders that can still go back, for whoever comes without one. */
@Component({
  selector: 'orders-return-order-choice',
  imports: [EmptyState, ErrorMessage, LoadingState, OrderChoice, TextPipe],
  template: `@if (delivered.hasValue()) {
      @if (choices().length) {
        <entity-order-choice
          path="orders/returns"
          [orders]="choices()"
          [until]="lastDayOf"
        />
      } @else {
        <ds-empty-state
          icon="returns"
          [level]="2"
          [heading]="'Nothing can go back at the moment' | text"
        >
          <p>
            {{
              'You have 30 days from the day something arrives. What came later than that may still be under warranty.'
                | text
            }}
          </p>
        </ds-empty-state>
      }
    } @else if (delivered.error()) {
      <core-error-message
        message="We couldn’t load the orders"
        (retry)="delivered.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
})
export class ReturnOrderChoice {
  protected readonly delivered = inject(ReturnsStore).orders(() => ({
    filters: { status: 'delivered' },
    pageSize: 50,
  }));
  protected readonly choices = computed(() =>
    (this.delivered.hasValue() ? this.delivered.value().items : []).filter(
      (order) => returnWindowOf(order).state === 'open',
    ),
  );
  protected readonly lastDayOf = (order: Order) => {
    const window = returnWindowOf(order);
    return window.state === 'open' ? window.lastDay : undefined;
  };
}

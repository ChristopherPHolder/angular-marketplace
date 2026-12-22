import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { List, ListItem, ListItemLink } from '@marketplace/design-system/list';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReturnsStore } from '@marketplace/orders/returns/data-access';
import { returnWindowOf } from '@marketplace/orders/returns/util';

/** The orders that can still go back, for whoever comes without one. */
@Component({
  selector: 'orders-return-order-choice',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    List,
    ListItem,
    ListItemLink,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  template: `@if (delivered.hasValue()) {
      @if (choices().length) {
        <h2>{{ 'Which order is it about?' | text }}</h2>
        <ds-list>
          @for (choice of choices(); track choice.order.id) {
            <ds-list-item>
              <a
                dsListItemLink
                coreMarketLink="orders/returns"
                [marketLinkParams]="{ orderId: choice.order.id }"
                >{{ choice.names }}</a
              >
              <span slot="detail">{{
                '{number} from {seller}, until {day}'
                  | text
                    : {
                        number: choice.order.number,
                        seller: choice.order.sellerName,
                        day: choice.lastDay | date,
                      }
              }}</span>
            </ds-list-item>
          }
        </ds-list>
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
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ReturnOrderChoice {
  protected readonly delivered = inject(ReturnsStore).orders(() => ({
    filters: { status: 'delivered' },
    pageSize: 50,
  }));
  protected readonly choices = computed(() => {
    const orders = this.delivered.hasValue()
      ? this.delivered.value().items
      : [];
    return orders.flatMap((order) => {
      const window = returnWindowOf(order);
      if (window.state !== 'open') return [];
      const names = order.lines
        .map(({ listingName }) => listingName)
        .join(', ');
      return [{ order, names, lastDay: window.lastDay }];
    });
  });
}

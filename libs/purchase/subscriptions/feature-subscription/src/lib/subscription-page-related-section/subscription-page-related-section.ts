import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Order } from '@marketplace/entities/order/model';
import { OrderTile } from '@marketplace/entities/order/ui';

/** A few other orders. Not there when this is the only one. */
@Component({
  selector: 'purchase-subscription-page-related-section',
  imports: [OrderTile, TextPipe],
  template: `@if (items().length) {
    <h2>{{ 'More orders' | text }}</h2>
    <ul>
      @for (order of items(); track order.id) {
        <li>
          <entity-order-tile
            [order]="order"
            [link]="'purchase/subscriptions/subscription/' + order.id"
          />
        </li>
      }
    </ul>
  }`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class SubscriptionPageRelatedSection {
  readonly items = input.required<readonly Order[]>();
}

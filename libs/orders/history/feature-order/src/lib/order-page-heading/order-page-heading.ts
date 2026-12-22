import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Order } from '@marketplace/entities/order/model';
import { OrderLabel, OrderTitlePipe } from '@marketplace/entities/order/ui';

/** Which order it is, when it was placed and who sells it. */
@Component({
  selector: 'orders-order-page-heading',
  imports: [
    DatePipe,
    Icon,
    Link,
    MarketLink,
    OrderLabel,
    OrderTitlePipe,
    TextPipe,
  ],
  template: `<a class="back" coreMarketLink="orders/history">
      <ds-icon name="arrow-left" [size]="16" />
      {{ 'Orders' | text }}
    </a>
    <div class="names">
      <h1>{{ 'Order {number}' | text: { number: order() | orderTitle } }}</h1>
      <entity-order-label [order]="order()" />
    </div>
    <p>
      {{ 'Ordered on {day}' | text: { day: order().placedAt | date: 'long' } }}
      ·
      <a dsLink [coreMarketLink]="'listing/sellers/' + order().sellerId">{{
        order().sellerName
      }}</a>
    </p>`,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
      container-type: inline-size;
    }
    .back {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      min-block-size: 24px;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    .names {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    h1 {
      margin: 0;
      font: 700 clamp(1.5rem, 6cqi, 2.25rem) / 1.2 var(--font-heading);
      overflow-wrap: anywhere;
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class OrderPageHeading {
  readonly order = input.required<Order>();
}

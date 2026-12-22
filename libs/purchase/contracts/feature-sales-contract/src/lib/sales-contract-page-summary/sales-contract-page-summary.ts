import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Card } from '@marketplace/design-system/card';
import { Order } from '@marketplace/entities/order/model';
import { OrderSummary } from '@marketplace/entities/order/ui';

/** The facts, beside the page or below it where there is little room. */
@Component({
  selector: 'purchase-sales-contract-page-summary',
  imports: [Card, MarketLink, OrderSummary, TextPipe],
  template: `<ds-card>
    <h2>{{ 'At a glance' | text }}</h2>
    <entity-order-summary [order]="order()" />
    <ul>
      <li>
        <a [coreMarketLink]="'listing/sellers/' + order().sellerId">{{
          order().sellerName
        }}</a>
      </li>
    </ul>
  </ds-card>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font-family: var(--font-heading);
      font-size: 1.125rem;
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: calc(var(--space) * 4) 0 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class SalesContractPageSummary {
  readonly order = input.required<Order>();
}

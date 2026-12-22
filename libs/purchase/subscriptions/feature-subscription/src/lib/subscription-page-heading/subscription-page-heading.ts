import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Order } from '@marketplace/entities/order/model';
import { OrderLabel, OrderTitlePipe } from '@marketplace/entities/order/ui';

/** What it is, and what can be done about it. */
@Component({
  selector: 'purchase-subscription-page-heading',
  imports: [Icon, MarketLink, MoneyPipe, OrderLabel, OrderTitlePipe, TextPipe],
  template: `<a class="back" coreMarketLink="purchase/subscriptions">
      <ds-icon name="arrow-left" [size]="16" />
      {{ 'Subscriptions' | text }}
    </a>
    <div class="names">
      <h1>{{ order() | orderTitle }}</h1>
      <entity-order-label [order]="order()" />
    </div>
    <p class="amount">{{ order().total | money }}</p>
    <div class="actions"><ng-content /></div>`,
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
    .names,
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    h1 {
      margin: 0;
      font: 700 clamp(1.5rem, 6cqi, 2.25rem) / 1.2 var(--font-heading);
      overflow-wrap: anywhere;
      text-wrap: balance;
    }
    .amount {
      margin: 0;
      font: 600 1.5rem / 1.3 var(--font-heading);
    }
    .actions {
      margin-block-start: calc(var(--space) * 2);
    }
  `,
})
export class SubscriptionPageHeading {
  readonly order = input.required<Order>();
}

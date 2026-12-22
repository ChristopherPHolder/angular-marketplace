import { Component, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Order } from '@marketplace/entities/order/model';
import { OrderHighlight } from '@marketplace/entities/order/ui';
import { SubscriptionsProgress } from '@marketplace/purchase/subscriptions/ui';

/** What there is to know about this order. */
@Component({
  selector: 'purchase-subscription-page-main-section',
  imports: [
    Image,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    OrderHighlight,
    SubscriptionsProgress,
    TextPipe,
  ],
  templateUrl: './subscription-page-main-section.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .lines li {
      display: grid;
      grid-template-columns: 3.5rem 1fr auto;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class SubscriptionPageMainSection {
  readonly order = input.required<Order>();
}

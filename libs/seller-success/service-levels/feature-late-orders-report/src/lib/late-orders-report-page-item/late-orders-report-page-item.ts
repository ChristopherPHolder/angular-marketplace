import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Order } from '@marketplace/entities/order/model';
import { OrderTitlePipe } from '@marketplace/entities/order/ui';

/** Tells one of the orders from the others. */
@Component({
  selector: 'seller-success-late-orders-report-page-item',
  imports: [Icon, Link, MarketLink, OrderTitlePipe],
  template: `<span class="mark"><ds-icon name="package" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'seller-success/service-levels/order-breach/' + order().id
        "
        >{{ order() | orderTitle }}</a
      >
      <small>
        <a dsLink [coreMarketLink]="'listing/sellers/' + order().sellerId">{{
          order().sellerName
        }}</a>
        <span>{{ order().addressName }}</span>
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class LateOrdersReportPageItem {
  readonly order = input.required<Order>();
}

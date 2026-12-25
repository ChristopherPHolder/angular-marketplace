import { Component, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { Order } from '@marketplace/entities/order/model';

/** What was ordered, line by line. */
@Component({
  selector: 'entity-order-inside',
  imports: [Image, Link, MarketLink, MoneyPipe, NumberPipe, TextPipe],
  template: `<h2>{{ 'What was ordered' | text }}</h2>
    <ul>
      @for (line of order().lines; track $index) {
        <li>
          <ds-image ratio="1" [src]="line.picture?.src" alt="" />
          <a dsLink [coreMarketLink]="'listing/details/' + line.listingId">{{
            line.listingName
          }}</a>
          <span>{{ line.quantity | number }} × {{ line.price | money }}</span>
        </li>
      }
    </ul>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: 3.5rem 1fr auto;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
  `,
})
export class OrderInside {
  readonly order = input.required<Order>();
}

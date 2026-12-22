import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Order } from '@marketplace/entities/order/model';
import { OrderTile } from '@marketplace/entities/order/ui';

/** A few other orders. Not there when this is the only one. */
@Component({
  selector: 'purchase-confirmation-page-related',
  imports: [OrderTile, TextPipe],
  template: `@if (items().length) {
    <h2>{{ 'More orders' | text }}</h2>
    <ul>
      @for (order of items(); track order.id) {
        <li>
          <entity-order-tile
            [order]="order"
            [link]="'purchase/checkout/confirmation/' + order.id"
          />
        </li>
      }
    </ul>
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 5);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    @container (width >= 48rem) {
      ul {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }
  `,
})
export class ConfirmationPageRelated {
  readonly items = input.required<readonly Order[]>();
}

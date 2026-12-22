import { Component, input } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import {
  ORDER_DELIVERY_MODE_OPTIONS,
  Order,
} from '@marketplace/entities/order/model';

/** How it gets to its buyer, where, and when. */
@Component({
  selector: 'orders-order-page-address',
  imports: [ChoicePipe, DatePipe, TextPipe],
  template: `<h2>{{ 'Delivery' | text }}</h2>
    <p>
      {{ order().deliveryMode | choice: modes }}
      @if (
        order().deliveryMode === 'parcel' || order().deliveryMode === 'freight'
      ) {
        <br />{{ order().addressName }}
      }
    </p>
    @if (order().expectedAt; as day) {
      <p class="muted">
        {{ 'Promised for {day}' | text: { day: day | date: 'long' } }}
      </p>
    }
    @if (order().note; as note) {
      <p class="muted">{{ 'You wrote: {note}' | text: { note } }}</p>
    }`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    p {
      margin: 0 0 calc(var(--space) * 2);
      overflow-wrap: anywhere;
    }
    .muted {
      color: var(--color-text-muted);
    }
  `,
})
export class OrderPageAddress {
  readonly order = input.required<Order>();

  protected readonly modes = ORDER_DELIVERY_MODE_OPTIONS;
}

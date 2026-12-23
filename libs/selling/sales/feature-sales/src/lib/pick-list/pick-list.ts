import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Order } from '@marketplace/entities/order/model';
import { pickListOf } from '@marketplace/selling/sales/util';

/** On paper: one walk through the store for all the orders somebody chose. */
@Component({
  selector: 'selling-pick-list',
  imports: [TextPipe],
  template: `<h2>{{ 'Pick list' | text }}</h2>
    <p>
      {{
        (orders().length === 1 ? '1 order' : '{count} orders')
          | text: { count: orders().length }
      }}
    </p>
    <table>
      <thead>
        <tr>
          <th scope="col">{{ 'Taken' | text }}</th>
          <th scope="col">{{ 'Quantity' | text }}</th>
          <th scope="col">{{ 'Item' | text }}</th>
          <th scope="col">{{ 'Goes into' | text }}</th>
        </tr>
      </thead>
      <tbody>
        @for (thing of things(); track thing.listingId) {
          <tr>
            <td><span class="box"></span></td>
            <td>{{ thing.quantity }}</td>
            <th scope="row">{{ thing.name }}</th>
            <td>
              @for (one of thing.goesTo; track $index) {
                <span class="order">{{ one.number }} × {{ one.quantity }}</span>
              }
            </td>
          </tr>
        }
      </tbody>
    </table>`,
  styles: `
    /* Paper is white in every market. */
    :host {
      display: block;
      padding: calc(var(--space) * 6);
      background: #fff;
      color: #111;
      overflow-x: auto;
    }
    h2,
    p {
      margin: 0 0 calc(var(--space) * 2);
    }
    h2 {
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    table {
      inline-size: 100%;
      border-collapse: collapse;
    }
    th,
    td {
      padding: calc(var(--space) * 2);
      border-block-end: 1px solid #bbb;
      text-align: start;
      vertical-align: top;
    }
    tr {
      break-inside: avoid;
    }
    .box {
      display: block;
      inline-size: 1rem;
      block-size: 1rem;
      border: 1.5px solid #111;
    }
    .order {
      display: block;
      white-space: nowrap;
    }
  `,
})
export class PickList {
  readonly orders = input.required<readonly Order[]>();

  protected readonly things = computed(() => pickListOf(this.orders()));
}

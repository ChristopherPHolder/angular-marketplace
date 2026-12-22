import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { Order } from '@marketplace/entities/order/model';
import { OrderLabel, OrderTitlePipe } from '@marketplace/entities/order/ui';

/** What it is, and what can be done about it. */
@Component({
  selector: 'purchase-sales-contract-page-heading',
  imports: [MoneyPipe, OrderLabel, OrderTitlePipe],
  template: `<div class="names">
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
export class SalesContractPageHeading {
  readonly order = input.required<Order>();
}

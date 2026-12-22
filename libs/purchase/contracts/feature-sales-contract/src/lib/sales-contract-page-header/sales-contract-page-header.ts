import { Component, input } from '@angular/core';
import { Order } from '@marketplace/entities/order/model';
import { OrderHeader } from '@marketplace/entities/order/ui';

/** What it is, with what can be done about it beside it. */
@Component({
  selector: 'purchase-sales-contract-page-header',
  imports: [OrderHeader],
  template: `<div class="top">
    <entity-order-header [order]="order()" />
    <div class="actions"><ng-content /></div>
  </div>`,
  styles: `
    .top,
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    .top {
      justify-content: space-between;
    }
    /* It measures itself, so it has no width of its own to give. */
    entity-order-header {
      flex: 1 1 100%;
      min-inline-size: 0;
    }
  `,
})
export class SalesContractPageHeader {
  readonly order = input.required<Order>();
}

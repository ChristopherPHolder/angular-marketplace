import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';
import { PurchaseOrderRow } from '@marketplace/entities/purchase-order/ui';
import { ArrivalsTodayOptions } from '../arrivals-today-options';

/** Many in little space. */
@Component({
  selector: 'warehouse-arrivals-today-compact-rows',
  imports: [PurchaseOrderRow, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of purchaseOrders(); track item.id) {
      <li><entity-purchase-order-row [purchaseOrder]="item" /></li>
    }
  </ul>`,
  styles: `
    :host {
      display: block;
    }
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class ArrivalsTodayCompactRows {
  readonly options = input.required<ArrivalsTodayOptions>();
  readonly purchaseOrders = input.required<readonly PurchaseOrder[]>();
}

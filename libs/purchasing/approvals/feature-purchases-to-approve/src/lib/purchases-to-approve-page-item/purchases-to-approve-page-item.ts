import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';
import { PurchaseOrderTitlePipe } from '@marketplace/entities/purchase-order/ui';

/** Tells one of the purchase orders from the others. */
@Component({
  selector: 'purchasing-purchases-to-approve-page-item',
  imports: [Icon, MarketLink, PurchaseOrderTitlePipe],
  template: `<span class="mark"><ds-icon name="receipt" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'purchasing/approvals/approve-a-purchase/' + purchaseOrder().id
        "
        >{{ purchaseOrder() | purchaseOrderTitle }}</a
      >
      <small>
        <span>{{ purchaseOrder().supplierName }}</span>
        <span>{{ purchaseOrder().orderedByName }}</span>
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
export class PurchasesToApprovePageItem {
  readonly purchaseOrder = input.required<PurchaseOrder>();
}

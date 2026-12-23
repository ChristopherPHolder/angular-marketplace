import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { SupplierPrice } from '@marketplace/entities/supplier-price/model';
import { SupplierPriceTitlePipe } from '@marketplace/entities/supplier-price/ui';

/** Tells one of the supplier prices from the others. */
@Component({
  selector: 'purchasing-supplier-prices-page-item',
  imports: [Icon, SupplierPriceTitlePipe],
  template: `<span class="mark"><ds-icon name="tag" [size]="20" /></span>
    <div>
      <strong>{{ supplierPrice() | supplierPriceTitle }}</strong>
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
    strong {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class SupplierPricesPageItem {
  readonly supplierPrice = input.required<SupplierPrice>();
}

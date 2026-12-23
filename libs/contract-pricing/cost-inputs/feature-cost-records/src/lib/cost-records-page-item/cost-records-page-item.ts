import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { SupplierPrice } from '@marketplace/entities/supplier-price/model';
import { SupplierPriceTitlePipe } from '@marketplace/entities/supplier-price/ui';

/** Tells one of the supplier prices from the others. */
@Component({
  selector: 'contract-pricing-cost-records-page-item',
  imports: [Icon, MarketLink, SupplierPriceTitlePipe],
  template: `<span class="mark"><ds-icon name="tag" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'contract-pricing/cost-inputs/cost-record/' + supplierPrice().id
        "
        >{{ supplierPrice() | supplierPriceTitle }}</a
      >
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
  `,
})
export class CostRecordsPageItem {
  readonly supplierPrice = input.required<SupplierPrice>();
}

import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Supplier } from '@marketplace/entities/supplier/model';
import { SupplierTitlePipe } from '@marketplace/entities/supplier/ui';

/** Tells one of the suppliers from the others. */
@Component({
  selector: 'sourcing-supplier-search-results-page-item',
  imports: [Image, MarketLink, SupplierTitlePipe],
  template: `<ds-image [src]="supplier().logo?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'sourcing/supplier-discovery/supplier-candidate/' + supplier().id
        "
        >{{ supplier() | supplierTitle }}</a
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
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class SupplierSearchResultsPageItem {
  readonly supplier = input.required<Supplier>();
}

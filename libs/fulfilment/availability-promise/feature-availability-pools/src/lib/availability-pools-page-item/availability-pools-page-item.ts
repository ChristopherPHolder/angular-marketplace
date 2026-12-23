import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { StockItem } from '@marketplace/entities/stock-item/model';
import { StockItemTitlePipe } from '@marketplace/entities/stock-item/ui';

/** Tells one of the stock from the others. */
@Component({
  selector: 'fulfilment-availability-pools-page-item',
  imports: [Icon, MarketLink, StockItemTitlePipe],
  template: `<span class="mark"><ds-icon name="package" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'fulfilment/availability-promise/availability-pool/' + stockItem().id
        "
        >{{ stockItem() | stockItemTitle }}</a
      >
      <small>
        <span>{{ stockItem().placeName }}</span>
        @if (stockItem().storeId) {
          <span>{{ stockItem().storeName }}</span>
        }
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
export class AvailabilityPoolsPageItem {
  readonly stockItem = input.required<StockItem>();
}

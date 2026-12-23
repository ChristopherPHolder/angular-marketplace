import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { PriceList } from '@marketplace/entities/price-list/model';
import { PriceListTitlePipe } from '@marketplace/entities/price-list/ui';

/** Tells one of the price lists from the others. */
@Component({
  selector: 'contract-pricing-price-lists-page-item',
  imports: [Icon, MarketLink, PriceListTitlePipe],
  template: `<span class="mark"><ds-icon name="tag" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="'contract-pricing/home/price-list/' + priceList().id"
        >{{ priceList() | priceListTitle }}</a
      >
      <small>
        @if (priceList().companyId) {
          <span>{{ priceList().companyName }}</span>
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
export class PriceListsPageItem {
  readonly priceList = input.required<PriceList>();
}

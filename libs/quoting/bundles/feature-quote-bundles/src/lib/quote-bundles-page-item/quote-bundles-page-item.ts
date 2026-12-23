import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { PriceList } from '@marketplace/entities/price-list/model';
import { PriceListTitlePipe } from '@marketplace/entities/price-list/ui';

/** Tells one of the price lists from the others. */
@Component({
  selector: 'quoting-quote-bundles-page-item',
  imports: [Icon, PriceListTitlePipe],
  template: `<span class="mark"><ds-icon name="tag" [size]="20" /></span>
    <div>
      <strong>{{ priceList() | priceListTitle }}</strong>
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
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class QuoteBundlesPageItem {
  readonly priceList = input.required<PriceList>();
}

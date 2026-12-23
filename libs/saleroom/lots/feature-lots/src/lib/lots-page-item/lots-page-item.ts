import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { Lot } from '@marketplace/entities/lot/model';
import { LotTitlePipe } from '@marketplace/entities/lot/ui';

/** Tells one of the lots from the others. */
@Component({
  selector: 'saleroom-lots-page-item',
  imports: [Image, Link, LotTitlePipe, MarketLink],
  template: `<ds-image [src]="lot().picture?.src" alt="" />
    <div>
      <a class="title" [coreMarketLink]="'saleroom/lots/lot/' + lot().id">{{
        lot() | lotTitle
      }}</a>
      <small>
        <span>{{ lot().saleName }}</span>
        @if (lot().listingId) {
          <a dsLink [coreMarketLink]="'listing/details/' + lot().listingId">{{
            lot().listingName
          }}</a>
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
export class LotsPageItem {
  readonly lot = input.required<Lot>();
}

import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Asset } from '@marketplace/entities/asset/model';
import { AssetTitlePipe } from '@marketplace/entities/asset/ui';

/** Tells one of the things to lend from the others. */
@Component({
  selector: 'facilities-access-badges-page-item',
  imports: [AssetTitlePipe, Image, MarketLink],
  template: `<ds-image [src]="asset().picture?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'facilities/keys-and-badges/access-badge/' + asset().id
        "
        >{{ asset() | assetTitle }}</a
      >
      <small>
        @if (asset().storeId) {
          <span>{{ asset().storeName }}</span>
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
export class AccessBadgesPageItem {
  readonly asset = input.required<Asset>();
}

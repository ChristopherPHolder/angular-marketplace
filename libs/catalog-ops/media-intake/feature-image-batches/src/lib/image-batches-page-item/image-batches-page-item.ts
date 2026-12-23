import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import { MediaAssetTitlePipe } from '@marketplace/entities/media-asset/ui';

/** Tells one of the files from the others. */
@Component({
  selector: 'catalog-ops-image-batches-page-item',
  imports: [Image, MarketLink, MediaAssetTitlePipe],
  template: `<ds-image [src]="mediaAsset().picture?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'catalog-ops/media-intake/image-review/' + mediaAsset().id
        "
        >{{ mediaAsset() | mediaAssetTitle }}</a
      >
      <small>
        <span>{{ mediaAsset().ownerName }}</span>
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
export class ImageBatchesPageItem {
  readonly mediaAsset = input.required<MediaAsset>();
}

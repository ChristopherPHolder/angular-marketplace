import { Component, input } from '@angular/core';
import { Image } from '@marketplace/design-system/image';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import { MediaAssetTitlePipe } from '@marketplace/entities/media-asset/ui';

/** Tells one of the files from the others. */
@Component({
  selector: 'product-data-item-pictures-page-item',
  imports: [Image, MediaAssetTitlePipe],
  template: `<ds-image [src]="mediaAsset().picture?.src" alt="" />
    <div>
      <strong>{{ mediaAsset() | mediaAssetTitle }}</strong>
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
export class ItemPicturesPageItem {
  readonly mediaAsset = input.required<MediaAsset>();
}

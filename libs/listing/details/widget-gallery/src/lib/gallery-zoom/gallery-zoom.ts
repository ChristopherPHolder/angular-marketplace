import { Component, input, output, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { Icon } from '@marketplace/design-system/icon';
import { Listing } from '@marketplace/entities/listing/model';
import { GalleryOptions } from '../gallery-options';
import { GalleryStage } from '../gallery-stage/gallery-stage';
import { GalleryThumbnails } from '../gallery-thumbnails/gallery-thumbnails';

/**
 * For things people look at closely: a glass follows the pointer over the
 * picture.
 */
@Component({
  selector: 'listing-gallery-zoom',
  imports: [GalleryStage, GalleryThumbnails, Icon, TextPipe],
  template: `<div class="gallery">
    <listing-gallery-stage
      [picture]="pictures()[index()]"
      [ratio]="options().ratio"
      [listingId]="listing().id"
      viewing="magnifier"
      (opened)="opened.emit(index())"
    />
    <p>
      <ds-icon name="zoom-in" />
      {{
        'Move over the picture to look closer. On a phone, use two fingers.'
          | text
      }}
    </p>
    <listing-gallery-thumbnails
      along="row"
      [pictures]="pictures()"
      [(index)]="index"
    />
  </div>`,
  styles: `
    .gallery {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    p {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class GalleryZoom {
  readonly options = input.required<GalleryOptions>();
  readonly listing = input.required<Listing>();
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();

  protected readonly index = signal(0);
}

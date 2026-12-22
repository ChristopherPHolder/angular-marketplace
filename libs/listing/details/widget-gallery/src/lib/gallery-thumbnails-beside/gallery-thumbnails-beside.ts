import { Component, input, linkedSignal, output } from '@angular/core';
import { Picture } from '@marketplace/core/media/util';
import { Listing } from '@marketplace/entities/listing/model';
import { GalleryOptions } from '../gallery-options';
import { GalleryStage } from '../gallery-stage/gallery-stage';
import { GalleryThumbnails } from '../gallery-thumbnails/gallery-thumbnails';

/**
 * The small pictures in a column beside the large one, or in a row below it.
 */
@Component({
  selector: 'listing-gallery-thumbnails-beside',
  imports: [GalleryStage, GalleryThumbnails],
  template: `<div class="gallery">
    <listing-gallery-thumbnails [pictures]="pictures()" [(index)]="index" />
    <listing-gallery-stage
      [picture]="pictures()[index()]"
      [ratio]="options().ratio"
      [listingId]="listing().id"
      (opened)="opened.emit(index())"
    />
  </div>`,
  styles: `
    .gallery {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    @container (width >= 36rem) {
      .gallery {
        grid-template-columns: 5rem minmax(0, 1fr);
      }
    }
    @container (width < 36rem) {
      listing-gallery-stage {
        order: -1;
      }
    }
  `,
})
export class GalleryThumbnailsBeside {
  readonly options = input.required<GalleryOptions>();
  readonly listing = input.required<Listing>();
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();

  /** Starts with the first one again when others come. */
  protected readonly index = linkedSignal({
    source: this.pictures,
    computation: () => 0,
  });
}

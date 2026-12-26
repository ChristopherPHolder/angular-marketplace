import { Component, input, linkedSignal, output } from '@angular/core';
import { Picture } from '@marketplace/core/media/util';
import { Listing } from '@marketplace/entities/listing/model';
import { GalleryOptions } from '../gallery-options';
import { GalleryStage } from '../gallery-stage/gallery-stage';
import { GalleryThumbnails } from '../gallery-thumbnails/gallery-thumbnails';

/**
 * The small pictures in a column beside the large one, or in a row below it. In a
 * place with a height of its own, which layouts name `filled`, the large one takes
 * all of it and the small ones lie on it.
 */
@Component({
  selector: 'listing-gallery-thumbnails-beside',
  imports: [GalleryStage, GalleryThumbnails],
  template: `<div class="gallery" [class.several]="pictures().length > 1">
    @if (pictures().length > 1) {
      <listing-gallery-thumbnails [pictures]="pictures()" [(index)]="index" />
    }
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
      .several {
        grid-template-columns: 5rem minmax(0, 1fr);
      }
    }
    @container (width < 36rem) {
      listing-gallery-stage {
        order: -1;
      }
    }
    @container filled (width > 0) {
      .gallery {
        position: relative;
        grid-template-columns: minmax(0, 1fr);
      }
      listing-gallery-thumbnails {
        position: absolute;
        inset: auto 0 calc(var(--media-covered, 0px) + var(--space) * 3);
        z-index: 1;
      }
    }
    @container filled (width < 48rem) {
      .several listing-gallery-stage {
        --above: 4.25rem;
      }
    }
    @container filled (width < 16rem) {
      listing-gallery-thumbnails {
        display: none;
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

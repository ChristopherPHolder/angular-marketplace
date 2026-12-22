import { Component, input, output, signal } from '@angular/core';
import { Picture } from '@marketplace/core/media/util';
import { Listing } from '@marketplace/entities/listing/model';
import { GalleryOptions } from '../gallery-options';
import { GalleryStage } from '../gallery-stage/gallery-stage';
import { GalleryThumbnails } from '../gallery-thumbnails/gallery-thumbnails';

/** One large picture, with the others in a row below it. */
@Component({
  selector: 'listing-gallery-thumbnails-below',
  imports: [GalleryStage, GalleryThumbnails],
  template: `<div class="gallery">
    <listing-gallery-stage
      [picture]="pictures()[index()]"
      [ratio]="options().ratio"
      [listingId]="listing().id"
      (opened)="opened.emit(index())"
    />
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
  `,
})
export class GalleryThumbnailsBelow {
  readonly options = input.required<GalleryOptions>();
  readonly listing = input.required<Listing>();
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();

  protected readonly index = signal(0);
}

import { Component, input, output, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Video } from '@marketplace/design-system/video';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { GalleryOptions } from '../gallery-options';
import { GalleryStage } from '../gallery-stage/gallery-stage';

/** Starts with the video, when there is one, and has the pictures below it. */
@Component({
  selector: 'listing-gallery-video-first',
  imports: [GalleryStage, ListingTitlePipe, MediaImage, TextPipe, Video],
  templateUrl: './gallery-video-first.html',
  styles: `
    .gallery {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    ds-video {
      overflow: hidden;
      border-radius: var(--radius);
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(6.5rem, 1fr));
      gap: calc(var(--space) * 2);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    button {
      display: block;
      inline-size: 100%;
      overflow: hidden;
      padding: 0;
      border: 0;
      border-radius: var(--radius);
      background: var(--color-border);
      cursor: zoom-in;
    }
  `,
})
export class GalleryVideoFirst {
  readonly options = input.required<GalleryOptions>();
  readonly listing = input.required<Listing>();
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();

  protected readonly index = signal(0);
}

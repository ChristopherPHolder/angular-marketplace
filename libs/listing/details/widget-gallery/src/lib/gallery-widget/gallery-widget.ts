import { Component, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { GalleryFullBleed } from '../gallery-full-bleed/gallery-full-bleed';
import { GalleryGrid } from '../gallery-grid/gallery-grid';
import { GalleryOptions, readGalleryOptions } from '../gallery-options';
import { GalleryScroller } from '../gallery-scroller/gallery-scroller';
import { GallerySkeleton } from '../gallery-skeleton/gallery-skeleton';
import { GalleryThumbnailsBelow } from '../gallery-thumbnails-below/gallery-thumbnails-below';
import { GalleryThumbnailsBeside } from '../gallery-thumbnails-beside/gallery-thumbnails-beside';
import { GalleryVideoFirst } from '../gallery-video-first/gallery-video-first';
import { GalleryZoom } from '../gallery-zoom/gallery-zoom';

/** The pictures of a listing, and all of them in full screen. */
@Component({
  selector: 'listing-gallery-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    GalleryFullBleed,
    GalleryGrid,
    GalleryScroller,
    GallerySkeleton,
    GalleryThumbnailsBelow,
    GalleryThumbnailsBeside,
    GalleryVideoFirst,
    GalleryZoom,
    Lightbox,
    TextPipe,
  ],
  templateUrl: './gallery-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !listing.value().pictures.length))`,
  },
})
export class GalleryWidget {
  private readonly widget = injectWidget<GalleryOptions>();
  private readonly store = inject(DetailsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'thumbnails-beside';
  protected readonly options = readGalleryOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly isOpen = signal(false);
  protected readonly index = signal(0);

  protected open(index: number): void {
    this.index.set(index);
    this.isOpen.set(true);
  }
}

import { Component, computed, inject, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readFromPage } from '@marketplace/core/page-state/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CHOSEN_VARIANT,
  asVariant,
  chosenVariant,
} from '@marketplace/entities/listing/model';
import { SharedParts } from '@marketplace/interactions/changing-page';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { GalleryFirst } from '../gallery-first/gallery-first';
import { GalleryFullBleed } from '../gallery-full-bleed/gallery-full-bleed';
import { GalleryGrid } from '../gallery-grid/gallery-grid';
import { GalleryMosaic } from '../gallery-mosaic/gallery-mosaic';
import { GalleryOneByOne } from '../gallery-one-by-one/gallery-one-by-one';
import { GalleryOptions, readGalleryOptions } from '../gallery-options';
import { GalleryScroller } from '../gallery-scroller/gallery-scroller';
import { GalleryThumbnailsBeside } from '../gallery-thumbnails-beside/gallery-thumbnails-beside';

/** The pictures of a listing, and all of them in full screen. */
@Component({
  selector: 'listing-gallery-widget',
  imports: [
    GalleryFirst,
    GalleryFullBleed,
    GalleryGrid,
    GalleryMosaic,
    GalleryOneByOne,
    GalleryScroller,
    GalleryThumbnailsBeside,
    Lightbox,
    LoadingState,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './gallery-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class GalleryWidget {
  private readonly widget = injectWidget<GalleryOptions>();
  private readonly store = inject(DetailsStore);
  private readonly chosen = readFromPage(CHOSEN_VARIANT);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'thumbnails-beside';
  protected readonly options = readGalleryOptions(this.widget.options);
  /** What it will look like. In these two, each picture has its own shape. */
  protected readonly shape = ['grid', 'full-bleed'].includes(this.design)
    ? undefined
    : this.options.ratio;
  protected readonly listing = this.store.one(() => this.listingId);
  /** The rest of the gallery comes once the picture from the card has landed. */
  protected readonly pictureMoves = inject(SharedParts).isMoving;
  protected readonly isOpen = signal(false);
  protected readonly index = signal(0);
  /** What somebody chose comes first. */
  protected readonly pictures = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    return listing
      ? asVariant(listing, chosenVariant(listing, this.chosen())).pictures
      : [];
  });

  protected open(index: number): void {
    this.index.set(index);
    this.isOpen.set(true);
  }
}

import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { MediaAssetSkeleton } from '@marketplace/entities/media-asset/ui';
import { MediaStore } from '@marketplace/listing/media/data-access';
import { FullScreenGalleryPageMainSection } from '../full-screen-gallery-page-main-section/full-screen-gallery-page-main-section';

const REQUEST: ListRequest = { pageSize: 6 };

/** Every picture and video, as large as your screen. */
@Component({
  selector: 'listing-full-screen-gallery-page',
  imports: [
    ErrorMessage,
    FullScreenGalleryPageMainSection,
    MediaAssetSkeleton,
    PageHeading,
    PageLayout,
    Slot,
  ],
  templateUrl: './full-screen-gallery-page.html',
})
export class FullScreenGalleryPage {
  private readonly store = inject(MediaStore);

  protected readonly list = this.store.list(() => REQUEST);

  constructor() {
    describePage(() => ({
      title: 'Full-screen gallery',
      description: 'Every picture and video, as large as your screen.',
    }));
  }
}

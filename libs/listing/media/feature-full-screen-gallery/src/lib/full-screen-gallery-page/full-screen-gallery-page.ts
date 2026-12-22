import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { MediaAssetSkeleton } from '@marketplace/entities/media-asset/ui';
import { MediaStore } from '@marketplace/listing/media/data-access';
import { FullScreenGalleryPageFigures } from '../full-screen-gallery-page-figures/full-screen-gallery-page-figures';
import { FullScreenGalleryPageMainSection } from '../full-screen-gallery-page-main-section/full-screen-gallery-page-main-section';

const REQUEST: ListRequest = { pageSize: 6 };

/** Every picture and video, as large as your screen. */
@Component({
  selector: 'listing-full-screen-gallery-page',
  imports: [
    ErrorMessage,
    FullScreenGalleryPageFigures,
    FullScreenGalleryPageMainSection,
    MediaAssetSkeleton,
    PageHeading,
    PageLayout,
    Slot,
  ],
  template: `<core-page-layout page="listing/media/full-screen-gallery">
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Full-screen gallery"
        intro="Every picture and video, as large as your screen."
      />
      <listing-full-screen-gallery-page-figures [total]="total()" />
      @if (list.hasValue()) {
        <listing-full-screen-gallery-page-main-section
          [items]="list.value().items"
        />
      } @else if (list.error()) {
        <core-error-message
          message="We couldn’t load this page"
          (retry)="list.reload()"
        />
      } @else {
        <entity-media-asset-skeleton like="card" [count]="3" />
      }
    </ng-template>
  </core-page-layout>`,
})
export class FullScreenGalleryPage {
  private readonly store = inject(MediaStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly total = computed(() =>
    this.list.hasValue() ? this.list.value().total : undefined,
  );

  constructor() {
    describePage(() => ({
      title: 'Full-screen gallery',
      description: 'Every picture and video, as large as your screen.',
    }));
  }
}

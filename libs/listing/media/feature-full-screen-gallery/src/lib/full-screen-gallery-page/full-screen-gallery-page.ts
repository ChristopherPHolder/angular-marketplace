import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MediaAssetCard } from '@marketplace/entities/media-asset/ui';
import { MediaStore } from '@marketplace/listing/media/data-access';

const REQUEST: ListRequest = { pageSize: 6 };

/** Every picture and video, as large as your screen. */
@Component({
  selector: 'listing-full-screen-gallery-page',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MediaAssetCard,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './full-screen-gallery-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
  `,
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

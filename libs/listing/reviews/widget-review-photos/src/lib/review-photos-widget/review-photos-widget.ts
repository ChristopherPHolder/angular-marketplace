import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import { ReviewPhotosCompact } from '../review-photos-compact/review-photos-compact';
import { ReviewPhotosFull } from '../review-photos-full/review-photos-full';
import { ReviewPhotosMosaic } from '../review-photos-mosaic/review-photos-mosaic';
import { ReviewPhotosOneByOne } from '../review-photos-one-by-one/review-photos-one-by-one';
import {
  ReviewPhotosOptions,
  readReviewPhotosOptions,
} from '../review-photos-options';
import { ReviewPhotosSkeleton } from '../review-photos-skeleton/review-photos-skeleton';
import { ReviewPhotosStrip } from '../review-photos-strip/review-photos-strip';

/** What buyers photographed at home. */
@Component({
  selector: 'listing-review-photos-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    Lightbox,
    ReviewPhotosCompact,
    ReviewPhotosFull,
    ReviewPhotosMosaic,
    ReviewPhotosOneByOne,
    ReviewPhotosSkeleton,
    ReviewPhotosStrip,
    TextPipe,
  ],
  templateUrl: './review-photos-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((reviews.hasValue() && !pictures().length))`,
  },
})
export class ReviewPhotosWidget {
  private readonly widget = injectWidget<ReviewPhotosOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReviewsStore);
  private readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readReviewPhotosOptions(this.widget.options);
  protected readonly reviews = this.store.list(() => ({
    sort: '-helpful',
    filters: { ...(this.listingId && { listingId: this.listingId }) },
    pageSize: 12,
  }));
  protected readonly pictures = computed((): readonly Picture[] =>
    (this.reviews.hasValue()
      ? (this.reviews.value()?.items ?? [])
      : []
    ).flatMap(({ pictures }) => pictures),
  );
  protected readonly isOpen = signal(false);
  protected readonly index = signal(0);

  protected open(index: number): void {
    this.index.set(index);
    this.isOpen.set(true);
  }
}

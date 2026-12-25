import { Component, computed, inject, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { PictureMosaic, PictureStrip } from '@marketplace/core/media/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import {
  ReviewPhotosOptions,
  readReviewPhotosOptions,
} from '../review-photos-options';

/** What buyers photographed at home. */
@Component({
  selector: 'listing-review-photos-widget',
  imports: [Lightbox, PictureMosaic, PictureStrip, TextPipe, WidgetFrame],
  templateUrl: './review-photos-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ReviewPhotosWidget {
  private readonly widget = injectWidget<ReviewPhotosOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReviewsStore);
  private readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'strip';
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

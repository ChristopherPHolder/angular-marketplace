import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import { ReviewListCards } from '../review-list-cards/review-list-cards';
import { ReviewListCompact } from '../review-list-compact/review-list-compact';
import {
  ReviewListOptions,
  readReviewListOptions,
} from '../review-list-options';
import { ReviewListSkeleton } from '../review-list-skeleton/review-list-skeleton';
import { ReviewListWithPhotos } from '../review-list-with-photos/review-list-with-photos';

/** What buyers write about it. */
@Component({
  selector: 'listing-review-list-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    Link,
    MarketLink,
    ReviewListCards,
    ReviewListCompact,
    ReviewListSkeleton,
    ReviewListWithPhotos,
    TextPipe,
  ],
  templateUrl: './review-list-widget.html',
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
    a[dsLink] {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((reviews.hasValue() && !reviews.value().items.length))`,
  },
})
export class ReviewListWidget {
  private readonly widget = injectWidget<ReviewListOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReviewsStore);
  private readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'cards';
  protected readonly options = readReviewListOptions(this.widget.options);
  protected readonly reviews = this.store.list(() => ({
    sort: '-writtenAt',
    filters: {
      status: 'published',
      ...(this.listingId && { listingId: this.listingId }),
    },
    pageSize: this.options.count,
  }));
}

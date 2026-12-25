import { Component, inject } from '@angular/core';
import { KindCard } from '@marketplace/core/kinds/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { REVIEW_VIEWS } from '@marketplace/entities/review/ui';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import {
  ReviewListOptions,
  readReviewListOptions,
} from '../review-list-options';
import { ReviewListWithPhotos } from '../review-list-with-photos/review-list-with-photos';

/** What buyers write about it. */
@Component({
  selector: 'listing-review-list-widget',
  imports: [
    Arrangement,
    Each,
    KindCard,
    Link,
    MarketLink,
    ReviewListWithPhotos,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './review-list-widget.html',
  styles: `
    :host {
      display: block;
    }
    a[dsLink] {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class ReviewListWidget {
  protected readonly reviewViews = REVIEW_VIEWS;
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

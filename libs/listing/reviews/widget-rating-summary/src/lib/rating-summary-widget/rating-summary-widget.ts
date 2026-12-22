import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import { RatingSummaryBreakdown } from '../rating-summary-breakdown/rating-summary-breakdown';
import { RatingSummaryByTopic } from '../rating-summary-by-topic/rating-summary-by-topic';
import { rateTopics, summarizeRatings } from '../rating-summary-of-reviews';
import {
  RatingSummaryOptions,
  readRatingSummaryOptions,
} from '../rating-summary-options';
import { RatingSummarySkeleton } from '../rating-summary-skeleton/rating-summary-skeleton';
import { RatingSummaryStars } from '../rating-summary-stars/rating-summary-stars';

/** How good buyers find it, all of them together. */
@Component({
  selector: 'listing-rating-summary-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    RatingSummaryBreakdown,
    RatingSummaryByTopic,
    RatingSummarySkeleton,
    RatingSummaryStars,
    TextPipe,
  ],
  templateUrl: './rating-summary-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((reviews.hasValue() && !reviews.value().items.length))`,
  },
})
export class RatingSummaryWidget {
  private readonly widget = injectWidget<RatingSummaryOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReviewsStore);
  private readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'stars';
  protected readonly options = readRatingSummaryOptions(this.widget.options);
  protected readonly reviews = this.store.list(() => ({
    filters: {
      ...(this.listingId && { listingId: this.listingId }),
      status: 'published',
    },
    pageSize: 100,
  }));
  protected readonly summary = computed(() =>
    summarizeRatings(
      this.reviews.hasValue() ? (this.reviews.value()?.items ?? []) : [],
    ),
  );
  protected readonly topics = computed(() =>
    rateTopics(
      this.reviews.hasValue() ? (this.reviews.value()?.items ?? []) : [],
      this.options.topics,
    ),
  );
}

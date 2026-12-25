import { Component, computed, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import { RatingSummaryBreakdown } from '../rating-summary-breakdown/rating-summary-breakdown';
import { summarizeRatings } from '../rating-summary-of-reviews';
import {
  RatingSummaryOptions,
  readRatingSummaryOptions,
} from '../rating-summary-options';
import { RatingSummaryStars } from '../rating-summary-stars/rating-summary-stars';

/** How good buyers find it, all of them together. */
@Component({
  selector: 'listing-rating-summary-widget',
  imports: [RatingSummaryBreakdown, RatingSummaryStars, WidgetFrame],
  templateUrl: './rating-summary-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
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
}

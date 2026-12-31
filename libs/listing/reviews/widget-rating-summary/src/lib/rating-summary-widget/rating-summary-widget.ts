import { Component, inject } from '@angular/core';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import { RatingBars } from '@marketplace/listing/reviews/ui';
import {
  RatingSummaryOptions,
  readRatingSummaryOptions,
} from '../rating-summary-options';
import { RatingSummaryStars } from '../rating-summary-stars/rating-summary-stars';

/** How good buyers find it, all of them together. */
@Component({
  selector: 'listing-rating-summary-widget',
  imports: [RatingBars, RatingSummaryStars, WidgetFrame],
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
  protected readonly listingId: string | undefined =
    this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'stars';
  protected readonly options = readRatingSummaryOptions(this.widget.options);
  /** Of the stars, as text or large. The bars are as high as any. */
  protected readonly height =
    this.design === 'breakdown'
      ? undefined
      : this.options.title
        ? '2.5rem'
        : '1.5rem';
  protected readonly summary = this.store.summary(() => this.listingId);
}

import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ReviewCard } from '@marketplace/entities/review/ui';
import { ReviewIntegrityStore } from '@marketplace/trust-safety/review-integrity/data-access';
import {
  WaitingReviewsOptions,
  readWaitingReviewsOptions,
} from '../waiting-reviews-options';

/** Reviews somebody has to read before they show. */
@Component({
  selector: 'trust-safety-waiting-reviews-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    ReviewCard,
    TextPipe,
  ],
  templateUrl: './waiting-reviews-widget.html',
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
export class WaitingReviewsWidget {
  private readonly widget = injectWidget<WaitingReviewsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReviewIntegrityStore);
  protected readonly options = readWaitingReviewsOptions(this.widget.options);
  protected readonly reviews = this.store.list(() => ({
    filters: { status: 'pending' },
    pageSize: this.options.count,
  }));
}

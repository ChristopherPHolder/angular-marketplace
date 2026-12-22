import { Component, computed, inject } from '@angular/core';
import { SocialProofStore } from '@marketplace/blocks/social-proof/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { Rating } from '@marketplace/design-system/rating';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { averageRating } from '@marketplace/entities/review/model';
import { RatingBarOptions, readRatingBarOptions } from '../rating-bar-options';

/**
 * How people rated what they bought here, in one line. It counts the newest
 * reviews, good and bad.
 */
@Component({
  selector: 'blocks-rating-bar-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    Rating,
    TextPipe,
  ],
  templateUrl: './rating-bar-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: calc(var(--space) * 1) calc(var(--space) * 5);
      padding: calc(var(--space) * 3) calc(var(--space) * 4);
      border-block: 1px solid var(--color-border);
      color: var(--color-text);
      font: 400 0.9375rem / 1.4 var(--font-body);
    }
    p {
      margin: 0;
    }
    .stars {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
    strong {
      font-size: 1.125rem;
    }
    .latest {
      flex: 0 1 auto;
      min-inline-size: 0;
      overflow: hidden;
      color: var(--color-text-muted);
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    @container (width < 40rem) {
      .latest {
        flex-basis: 100%;
        text-align: center;
      }
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((reviews.hasValue() && !reviews.value().items.length))`,
  },
})
export class RatingBarWidget {
  private readonly widget = injectWidget<RatingBarOptions>();
  private readonly store = inject(SocialProofStore);
  protected readonly options = readRatingBarOptions(this.widget.options);
  protected readonly reviews = this.store.reviews(() => ({
    filters: { status: 'published' },
    sort: '-writtenAt',
    pageSize: 100,
  }));
  protected readonly average = computed(() =>
    averageRating(
      this.reviews.hasValue() ? (this.reviews.value()?.items ?? []) : [],
    ),
  );
}

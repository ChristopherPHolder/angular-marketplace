import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Review,
  ReviewStatus,
  reviewTitle,
} from '@marketplace/entities/review/model';
import {
  ReviewHighlight,
  ReviewInspector,
  ReviewLabel,
  ReviewTile,
  ReviewTitlePipe,
} from '@marketplace/entities/review/ui';
import { CustomerRatingsStore } from '@marketplace/field-service/customer-ratings/data-access';
import { VisitRatingPageFacts } from '../visit-rating-page-facts/visit-rating-page-facts';
import { VisitRatingPageStory } from '../visit-rating-page-story/visit-rating-page-story';

/** Score, words and our answer. */
@Component({
  selector: 'field-service-visit-rating-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    ReviewHighlight,
    ReviewInspector,
    ReviewLabel,
    ReviewTile,
    ReviewTitlePipe,
    Slot,
    TextPipe,
    VisitRatingPageFacts,
    VisitRatingPageStory,
  ],
  templateUrl: './visit-rating-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class VisitRatingPage {
  private readonly store = inject(CustomerRatingsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly review = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.review.hasValue() ? this.store.steps(this.review.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const review = this.review.hasValue() ? this.review.value() : undefined;
      return {
        title: review ? reviewTitle(review) : 'Visit rating',
        description: review?.text,
        isPrivate: true,
      };
    });
  }

  protected async move(status: ReviewStatus): Promise<void> {
    const review = this.review.value();
    if (!review) return;
    await this.moving.run(async () =>
      this.review.set(await this.store.move(review, status)),
    );
  }
  protected async save(changes: Partial<Review>): Promise<void> {
    const review = this.review.value();
    if (!review) return;
    await this.saving.run(async () =>
      this.review.set(await this.store.change(review.id, changes)),
    );
  }
}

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
import { Permissions } from '@marketplace/core/permissions/util';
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
import { ReviewIntegrityStore } from '@marketplace/trust-safety/review-integrity/data-access';
import { SuspectReviewPageFacts } from '../suspect-review-page-facts/suspect-review-page-facts';
import { SuspectReviewPageStory } from '../suspect-review-page-story/suspect-review-page-story';

/** The text, its author and why it was flagged. */
@Component({
  selector: 'trust-safety-suspect-review-page',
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
    SuspectReviewPageFacts,
    SuspectReviewPageStory,
    TextPipe,
  ],
  templateUrl: './suspect-review-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class SuspectReviewPage {
  private readonly store = inject(ReviewIntegrityStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('trust-safety.review-integrity.manage'),
  );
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
    this.review.hasValue() &&
    this.permissions.can('trust-safety.review-integrity.manage')
      ? this.store.steps(this.review.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const review = this.review.hasValue() ? this.review.value() : undefined;
      return {
        title: review ? reviewTitle(review) : 'Suspect review',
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

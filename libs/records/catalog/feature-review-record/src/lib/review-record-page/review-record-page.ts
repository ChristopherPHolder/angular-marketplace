import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ReviewLoader,
  ReviewRepository,
} from '@marketplace/entities/review/data-access';
import { Review, ReviewDraft } from '@marketplace/entities/review/model';
import {
  ReviewCard,
  ReviewHighlight,
  ReviewInspector,
  ReviewLabel,
  ReviewTile,
  ReviewTitlePipe,
} from '@marketplace/entities/review/ui';

/** One record: review, the way it looks across the market. */
@Component({
  selector: 'records-review-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    ReviewCard,
    ReviewHighlight,
    ReviewInspector,
    ReviewLabel,
    ReviewTile,
    ReviewTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './review-record-page.html',
  styleUrl: './review-record-page.scss',
})
export class ReviewRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ReviewRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.catalog.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ReviewLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Review',
      description: 'One record: review.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Review>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ReviewDraft>),
    );
    this.record.reload();
  }
}

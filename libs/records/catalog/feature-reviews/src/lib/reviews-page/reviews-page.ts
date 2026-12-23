import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ReviewLoader,
  ReviewRepository,
} from '@marketplace/entities/review/data-access';
import {
  REVIEW_STATUSES,
  ReviewDraft,
} from '@marketplace/entities/review/model';
import { ReviewWays, ReviewRow } from '@marketplace/entities/review/ui';

/** Every record of this kind: reviews. */
@Component({
  selector: 'records-reviews-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    ReviewRow,
    ReviewWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './reviews-page.html',
  styleUrl: './reviews-page.scss',
})
export class ReviewsPage {
  private readonly repository = inject(ReviewRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.catalog.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-writtenAt',
    filters: ['status'],
  });
  protected readonly list = inject(ReviewLoader).list(this.address.request);
  protected readonly orders = [{ value: '-writtenAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: REVIEW_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Reviews',
      description: 'Every record of this kind: reviews.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<ReviewDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}

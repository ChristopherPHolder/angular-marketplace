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
  RecallLoader,
  RecallRepository,
} from '@marketplace/entities/recall/data-access';
import {
  RECALL_STATUSES,
  RecallDraft,
} from '@marketplace/entities/recall/model';
import { RecallWays, RecallRow } from '@marketplace/entities/recall/ui';

/** Every record of this kind: recalls. */
@Component({
  selector: 'records-recalls-page',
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
    RecallRow,
    RecallWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './recalls-page.html',
  styleUrl: './recalls-page.scss',
})
export class RecallsPage {
  private readonly repository = inject(RecallRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-startedAt',
    filters: ['status'],
  });
  protected readonly list = inject(RecallLoader).list(this.address.request);
  protected readonly orders = [{ value: '-startedAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: RECALL_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Recalls',
      description: 'Every record of this kind: recalls.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<RecallDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}

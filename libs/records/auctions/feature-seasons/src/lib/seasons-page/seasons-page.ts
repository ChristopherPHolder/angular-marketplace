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
  SeasonLoader,
  SeasonRepository,
} from '@marketplace/entities/season/data-access';
import {
  SEASON_STATUSES,
  SeasonDraft,
} from '@marketplace/entities/season/model';
import { SeasonWays, SeasonRow } from '@marketplace/entities/season/ui';

/** Every record of this kind: season tickets. */
@Component({
  selector: 'records-seasons-page',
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
    SeasonRow,
    SeasonWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './seasons-page.html',
  styleUrl: './seasons-page.scss',
})
export class SeasonsPage {
  private readonly repository = inject(SeasonRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-startsAt',
    filters: ['status'],
  });
  protected readonly list = inject(SeasonLoader).list(this.address.request);
  protected readonly orders = [{ value: '-startsAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: SEASON_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Season tickets',
      description: 'Every record of this kind: season tickets.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<SeasonDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}

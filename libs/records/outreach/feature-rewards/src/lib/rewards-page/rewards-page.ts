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
  RewardLoader,
  RewardRepository,
} from '@marketplace/entities/reward/data-access';
import {
  REWARD_STATUSES,
  RewardDraft,
} from '@marketplace/entities/reward/model';
import { RewardWays, RewardRow } from '@marketplace/entities/reward/ui';

/** Every record of this kind: rewards. */
@Component({
  selector: 'records-rewards-page',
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
    RewardRow,
    RewardWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './rewards-page.html',
  styleUrl: './rewards-page.scss',
})
export class RewardsPage {
  private readonly repository = inject(RewardRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.outreach.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'points',
    filters: ['status'],
  });
  protected readonly list = inject(RewardLoader).list(this.address.request);
  protected readonly orders = [{ value: 'points', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: REWARD_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Rewards',
      description: 'Every record of this kind: rewards.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<RewardDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}

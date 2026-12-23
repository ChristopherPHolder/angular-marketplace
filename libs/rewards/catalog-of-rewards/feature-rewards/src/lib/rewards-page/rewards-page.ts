import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { sharedSteps } from '@marketplace/core/processes/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BulkActions,
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import {
  ListFilter,
  NOTHING_SELECTED,
  Selection,
} from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  REWARD_KIND_OPTIONS,
  REWARD_STATUSES,
  RewardStatus,
} from '@marketplace/entities/reward/model';
import { RewardWays } from '@marketplace/entities/reward/ui';
import { CatalogOfRewardsStore } from '@marketplace/rewards/catalog-of-rewards/data-access';
import { RewardsPageTable } from '../rewards-page-table/rewards-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'points', label: 'Points needed: lowest first' },
  { value: '-points', label: 'Points needed: highest first' },
  { value: '-stock', label: 'Left: highest first' },
  { value: '-redeemed', label: 'Redeemed: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: REWARD_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: REWARD_KIND_OPTIONS },
];

/** Everything members can exchange points for. */
@Component({
  selector: 'rewards-rewards-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    RewardWays,
    RewardsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './rewards-page.html',
})
export class RewardsPage {
  private readonly store = inject(CatalogOfRewardsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('rewards.catalog-of-rewards.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'points',
    filters: ['status', 'kind'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);
  protected readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  protected readonly steps = computed(() =>
    sharedSteps(this.chosenOnes(), (one) => this.store.steps(one)),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Rewards',
      description: 'Everything members can exchange points for.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: RewardStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).some(({ value }) => value === status),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((one) => this.store.move(one, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
  protected moveThese(
    ids: readonly string[],
    status: RewardStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

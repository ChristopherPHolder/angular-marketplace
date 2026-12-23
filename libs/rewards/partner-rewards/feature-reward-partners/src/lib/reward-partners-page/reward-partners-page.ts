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
  PARTNER_KIND_OPTIONS,
  PARTNER_LEVEL_OPTIONS,
  PARTNER_STATUSES,
  PartnerStatus,
} from '@marketplace/entities/partner/model';
import { PartnerWays } from '@marketplace/entities/partner/ui';
import { PartnerRewardsStore } from '@marketplace/rewards/partner-rewards/data-access';
import { RewardPartnersPageTable } from '../reward-partners-page-table/reward-partners-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-commission', label: 'Share of a sale: highest first' },
  { value: '-orders', label: 'Orders: highest first' },
  { value: 'earned', label: 'Cheapest first' },
  { value: '-joinedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: PARTNER_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: PARTNER_KIND_OPTIONS },
  { name: 'level', label: 'Level', options: PARTNER_LEVEL_OPTIONS },
];

/** Who accepts and issues our points. */
@Component({
  selector: 'rewards-reward-partners-page',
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
    PartnerWays,
    RewardPartnersPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './reward-partners-page.html',
})
export class RewardPartnersPage {
  private readonly store = inject(PartnerRewardsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('rewards.partner-rewards.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'kind', 'level'],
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
      title: 'Reward partners',
      description: 'Who accepts and issues our points.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: PartnerStatus): Promise<void> {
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
    status: PartnerStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

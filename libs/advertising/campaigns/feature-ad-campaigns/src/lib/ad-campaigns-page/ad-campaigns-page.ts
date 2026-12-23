import { Component, computed, inject, signal } from '@angular/core';
import { CampaignsStore } from '@marketplace/advertising/campaigns/data-access';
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
  CAMPAIGN_GOAL_OPTIONS,
  CAMPAIGN_PLACEMENT_OPTIONS,
  CAMPAIGN_STATUSES,
  CampaignStatus,
} from '@marketplace/entities/campaign/model';
import { CampaignWays } from '@marketplace/entities/campaign/ui';
import { AdCampaignsPageTable } from '../ad-campaigns-page-table/ad-campaigns-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-startsAt', label: 'Newest first' },
  { value: 'startsAt', label: 'Oldest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CAMPAIGN_STATUSES, isMain: true },
  { name: 'goal', label: 'Goal', options: CAMPAIGN_GOAL_OPTIONS },
  { name: 'placement', label: 'Shown', options: CAMPAIGN_PLACEMENT_OPTIONS },
];

/** What runs, what it costs, and what it brings. */
@Component({
  selector: 'advertising-ad-campaigns-page',
  imports: [
    AdCampaignsPageTable,
    Alert,
    BulkActions,
    CampaignWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './ad-campaigns-page.html',
})
export class AdCampaignsPage {
  private readonly store = inject(CampaignsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('advertising.campaigns.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-startsAt',
    filters: ['status', 'goal', 'placement'],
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
      title: 'Ad campaigns',
      description: 'What runs, what it costs, and what it brings.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: CampaignStatus): Promise<void> {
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
    status: CampaignStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

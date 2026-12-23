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
  MARKETING_CAMPAIGN_CHANNEL_OPTIONS,
  MARKETING_CAMPAIGN_STATUSES,
  MarketingCampaignStatus,
} from '@marketplace/entities/marketing-campaign/model';
import { MarketingCampaignWays } from '@marketplace/entities/marketing-campaign/ui';
import { CustomerJourneysStore } from '@marketplace/marketing/customer-journeys/data-access';
import { CustomerJourneysPageTable } from '../customer-journeys-page-table/customer-journeys-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-startsAt', label: 'Newest first' },
  { value: 'startsAt', label: 'Oldest first' },
  { value: 'budget', label: 'Cheapest first' },
  { value: '-sent', label: 'Sent: highest first' },
  { value: '-opened', label: 'Opened: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: MARKETING_CAMPAIGN_STATUSES,
    isMain: true,
  },
  {
    name: 'channel',
    label: 'Sent by',
    options: MARKETING_CAMPAIGN_CHANNEL_OPTIONS,
  },
];

/** The journeys that run by themselves. */
@Component({
  selector: 'marketing-customer-journeys-page',
  imports: [
    Alert,
    BulkActions,
    CustomerJourneysPageTable,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketingCampaignWays,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './customer-journeys-page.html',
})
export class CustomerJourneysPage {
  private readonly store = inject(CustomerJourneysStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('marketing.customer-journeys.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-startsAt',
    filters: ['status', 'channel'],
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
      title: 'Customer journeys',
      description: 'The journeys that run by themselves.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: MarketingCampaignStatus): Promise<void> {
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
    status: MarketingCampaignStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

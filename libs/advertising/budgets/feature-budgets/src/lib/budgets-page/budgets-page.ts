import { Component, computed, inject, signal } from '@angular/core';
import { BudgetsStore } from '@marketplace/advertising/budgets/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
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
} from '@marketplace/entities/campaign/model';
import { CampaignWays } from '@marketplace/entities/campaign/ui';
import { BudgetsPageTable } from '../budgets-page-table/budgets-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-startsAt', label: 'Newest first' },
  { value: 'startsAt', label: 'Oldest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CAMPAIGN_STATUSES, isMain: true },
  { name: 'goal', label: 'Goal', options: CAMPAIGN_GOAL_OPTIONS },
  { name: 'placement', label: 'Shown', options: CAMPAIGN_PLACEMENT_OPTIONS },
];

/** How much is left, and how long it lasts. */
@Component({
  selector: 'advertising-budgets-page',
  imports: [
    Alert,
    BudgetsPageTable,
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
  templateUrl: './budgets-page.html',
})
export class BudgetsPage {
  private readonly store = inject(BudgetsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('advertising.budgets.manage'),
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

  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Budgets',
      description: 'How much is left, and how long it lasts.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}

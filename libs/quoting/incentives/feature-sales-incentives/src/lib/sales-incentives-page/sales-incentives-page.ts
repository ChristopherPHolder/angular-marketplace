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
  PAYOUT_SPEED_OPTIONS,
  PAYOUT_STATUSES,
  PayoutStatus,
} from '@marketplace/entities/payout/model';
import { PayoutWays } from '@marketplace/entities/payout/ui';
import { IncentivesStore } from '@marketplace/quoting/incentives/data-access';
import { SalesIncentivesPageTable } from '../sales-incentives-page-table/sales-incentives-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-createdAt', label: 'Newest first' },
  { value: 'createdAt', label: 'Oldest first' },
  { value: 'gross', label: 'Cheapest first' },
  { value: '-orders', label: 'Orders: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: PAYOUT_STATUSES, isMain: true },
  { name: 'speed', label: 'Speed', options: PAYOUT_SPEED_OPTIONS },
];

/** Money earned and paid under incentive plans. */
@Component({
  selector: 'quoting-sales-incentives-page',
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
    PayoutWays,
    SalesIncentivesPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './sales-incentives-page.html',
})
export class SalesIncentivesPage {
  private readonly store = inject(IncentivesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('quoting.incentives.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-createdAt',
    filters: ['status', 'speed'],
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
      title: 'Sales incentives',
      description: 'Money earned and paid under incentive plans.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: PayoutStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).some(({ value }) => value === status),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((one) => this.store.move(one, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected moveThese(
    ids: readonly string[],
    status: PayoutStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

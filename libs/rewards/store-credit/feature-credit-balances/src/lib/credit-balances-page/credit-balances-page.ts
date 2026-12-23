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
  LEDGER_ENTRY_SIDE_OPTIONS,
  LEDGER_ENTRY_STATUSES,
  LedgerEntryStatus,
} from '@marketplace/entities/ledger-entry/model';
import { LedgerEntryWays } from '@marketplace/entities/ledger-entry/ui';
import { StoreCreditStore } from '@marketplace/rewards/store-credit/data-access';
import { CreditBalancesPageTable } from '../credit-balances-page-table/credit-balances-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-bookedOn', label: 'Newest first' },
  { value: 'bookedOn', label: 'Oldest first' },
  { value: 'amount', label: 'Cheapest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: LEDGER_ENTRY_STATUSES,
    isMain: true,
  },
  { name: 'side', label: 'Side', options: LEDGER_ENTRY_SIDE_OPTIONS },
];

/** Entries that add to or spend credit. */
@Component({
  selector: 'rewards-credit-balances-page',
  imports: [
    Alert,
    BulkActions,
    CreditBalancesPageTable,
    ErrorMessage,
    LedgerEntryWays,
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
  templateUrl: './credit-balances-page.html',
})
export class CreditBalancesPage {
  private readonly store = inject(StoreCreditStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('rewards.store-credit.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-bookedOn',
    filters: ['status', 'side'],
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
      title: 'Credit balances',
      description: 'Entries that add to or spend credit.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: LedgerEntryStatus): Promise<void> {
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
    status: LedgerEntryStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

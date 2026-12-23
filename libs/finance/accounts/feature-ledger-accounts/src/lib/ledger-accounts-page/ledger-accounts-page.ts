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
  LEDGER_ACCOUNT_KIND_OPTIONS,
  LEDGER_ACCOUNT_STATUSES,
  LedgerAccountStatus,
} from '@marketplace/entities/ledger-account/model';
import { LedgerAccountWays } from '@marketplace/entities/ledger-account/ui';
import { AccountsStore } from '@marketplace/finance/accounts/data-access';
import { LedgerAccountsPageTable } from '../ledger-accounts-page-table/ledger-accounts-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'code', label: 'From A to Z' },
  { value: 'balance', label: 'Cheapest first' },
  { value: '-entries', label: 'Entries: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: LEDGER_ACCOUNT_STATUSES,
    isMain: true,
  },
  { name: 'kind', label: 'Kind', options: LEDGER_ACCOUNT_KIND_OPTIONS },
];

/** Every account with its balance. */
@Component({
  selector: 'finance-ledger-accounts-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    LedgerAccountWays,
    LedgerAccountsPageTable,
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
  templateUrl: './ledger-accounts-page.html',
})
export class LedgerAccountsPage {
  private readonly store = inject(AccountsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('finance.accounts.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'code',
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
      title: 'Ledger accounts',
      description: 'Every account with its balance.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: LedgerAccountStatus): Promise<void> {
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
    status: LedgerAccountStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

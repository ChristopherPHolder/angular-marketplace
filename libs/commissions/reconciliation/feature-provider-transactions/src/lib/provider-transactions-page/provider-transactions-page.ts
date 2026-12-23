import { Component, computed, inject, signal } from '@angular/core';
import { ReconciliationStore } from '@marketplace/commissions/reconciliation/data-access';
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
  BANK_TRANSACTION_METHOD_OPTIONS,
  BANK_TRANSACTION_STATUSES,
  BankTransactionStatus,
} from '@marketplace/entities/bank-transaction/model';
import { BankTransactionWays } from '@marketplace/entities/bank-transaction/ui';
import { ProviderTransactionsPageTable } from '../provider-transactions-page-table/provider-transactions-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-bookedAt', label: 'Newest first' },
  { value: 'bookedAt', label: 'Oldest first' },
  { value: 'amount', label: 'Cheapest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: BANK_TRANSACTION_STATUSES,
    isMain: true,
  },
  { name: 'method', label: 'How', options: BANK_TRANSACTION_METHOD_OPTIONS },
];

/** Every line from banks and payment providers. */
@Component({
  selector: 'commissions-provider-transactions-page',
  imports: [
    Alert,
    BankTransactionWays,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    ProviderTransactionsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './provider-transactions-page.html',
})
export class ProviderTransactionsPage {
  private readonly store = inject(ReconciliationStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('commissions.reconciliation.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-bookedAt',
    filters: ['status', 'method'],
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
      title: 'Provider transactions',
      description: 'Every line from banks and payment providers.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: BankTransactionStatus): Promise<void> {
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
    status: BankTransactionStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

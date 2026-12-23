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
  INVOICE_KIND_OPTIONS,
  INVOICE_STATUSES,
  InvoiceStatus,
} from '@marketplace/entities/invoice/model';
import { InvoiceWays } from '@marketplace/entities/invoice/ui';
import { DealerFinanceStore } from '@marketplace/wholesale/dealer-finance/data-access';
import { DealerAccountsPageTable } from '../dealer-accounts-page-table/dealer-accounts-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-issuedAt', label: 'Newest first' },
  { value: 'issuedAt', label: 'Oldest first' },
  { value: 'net', label: 'Cheapest first' },
  { value: '-taxRate', label: 'Tax rate: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: INVOICE_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: INVOICE_KIND_OPTIONS },
];

/** Open and overdue invoices of every dealer. */
@Component({
  selector: 'wholesale-dealer-accounts-page',
  imports: [
    Alert,
    BulkActions,
    DealerAccountsPageTable,
    ErrorMessage,
    InvoiceWays,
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
  templateUrl: './dealer-accounts-page.html',
})
export class DealerAccountsPage {
  private readonly store = inject(DealerFinanceStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('wholesale.dealer-finance.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-issuedAt',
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
      title: 'Dealer accounts',
      description: 'Open and overdue invoices of every dealer.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: InvoiceStatus): Promise<void> {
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
    status: InvoiceStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

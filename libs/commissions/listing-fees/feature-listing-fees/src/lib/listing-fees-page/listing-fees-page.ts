import { Component, computed, inject, signal } from '@angular/core';
import { ListingFeesStore } from '@marketplace/commissions/listing-fees/data-access';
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
import { ListingFeesPageTable } from '../listing-fees-page-table/listing-fees-page-table';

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

/** Fee invoices, open and paid. */
@Component({
  selector: 'commissions-listing-fees-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    InvoiceWays,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    ListingFeesPageTable,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './listing-fees-page.html',
})
export class ListingFeesPage {
  private readonly store = inject(ListingFeesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('commissions.listing-fees.manage'),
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
      title: 'Listing fees',
      description: 'Fee invoices, open and paid.',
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

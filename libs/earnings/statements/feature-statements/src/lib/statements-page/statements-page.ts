import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StatementsStore } from '@marketplace/earnings/statements/data-access';
import {
  INVOICE_KIND_OPTIONS,
  INVOICE_STATUSES,
} from '@marketplace/entities/invoice/model';
import { InvoiceWays } from '@marketplace/entities/invoice/ui';
import { StatementsPageTable } from '../statements-page-table/statements-page-table';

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

/** One for each month. */
@Component({
  selector: 'earnings-statements-page',
  imports: [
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
    StatementsPageTable,
    TextPipe,
  ],
  templateUrl: './statements-page.html',
})
export class StatementsPage {
  private readonly store = inject(StatementsStore);

  protected readonly address = injectListAddress({
    sort: '-issuedAt',
    filters: ['status', 'kind'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Statements',
      description: 'One for each month.',
      isPrivate: true,
    }));
  }
}

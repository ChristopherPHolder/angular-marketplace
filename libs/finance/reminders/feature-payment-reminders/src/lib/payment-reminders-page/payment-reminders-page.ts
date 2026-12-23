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
import { INVOICE_KIND_OPTIONS } from '@marketplace/entities/invoice/model';
import { InvoiceWays } from '@marketplace/entities/invoice/ui';
import { RemindersStore } from '@marketplace/finance/reminders/data-access';
import { PaymentRemindersPageTable } from '../payment-reminders-page-table/payment-reminders-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-issuedAt', label: 'Newest first' },
  { value: 'issuedAt', label: 'Oldest first' },
  { value: 'net', label: 'Cheapest first' },
  { value: '-taxRate', label: 'Tax rate: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'kind', label: 'Kind', options: INVOICE_KIND_OPTIONS },
];

/** Invoices past their date, ready for a reminder. */
@Component({
  selector: 'finance-payment-reminders-page',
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
    PaymentRemindersPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './payment-reminders-page.html',
})
export class PaymentRemindersPage {
  private readonly store = inject(RemindersStore);

  protected readonly address = injectListAddress({
    sort: '-issuedAt',
    filters: ['kind'],
    always: { status: 'overdue' },
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Payment reminders',
      description: 'Invoices past their date, ready for a reminder.',
      isPrivate: true,
    }));
  }
}

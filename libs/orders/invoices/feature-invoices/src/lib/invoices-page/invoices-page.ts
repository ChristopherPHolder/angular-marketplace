import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InvoicesStore } from '@marketplace/orders/invoices/data-access';
import { byYear } from '@marketplace/orders/invoices/util';
import { InvoicesYear } from '../invoices-year/invoices-year';

const ORDERS: readonly ListOrder[] = [
  { value: '-issuedAt', label: 'Newest first' },
  { value: 'issuedAt', label: 'Oldest first' },
];

/** Every invoice, year by year, the way people need them for their taxes. */
@Component({
  selector: 'orders-invoices-page',
  imports: [
    ErrorMessage,
    InvoicesYear,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './invoices-page.html',
})
export class InvoicesPage {
  protected readonly address = injectListAddress({
    sort: '-issuedAt',
    filters: ['orderId'],
    pageSize: 50,
  });
  protected readonly list = inject(InvoicesStore).list(this.address.request);
  protected readonly years = computed(() =>
    byYear(this.list.hasValue() ? this.list.value().items : []),
  );
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({ title: 'Invoices', isPrivate: true }));
  }
}

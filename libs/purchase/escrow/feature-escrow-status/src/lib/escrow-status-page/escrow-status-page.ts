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
import {
  PAYMENT_METHOD_OPTIONS,
  PAYMENT_PURPOSE_OPTIONS,
  PAYMENT_STATUSES,
} from '@marketplace/entities/payment/model';
import { PaymentWays } from '@marketplace/entities/payment/ui';
import { EscrowStore } from '@marketplace/purchase/escrow/data-access';
import { EscrowStatusPageTable } from '../escrow-status-page-table/escrow-status-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-createdAt', label: 'Newest first' },
  { value: 'createdAt', label: 'Oldest first' },
  { value: 'amount', label: 'Cheapest first' },
  { value: '-risk', label: 'Risk: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: PAYMENT_STATUSES, isMain: true },
  { name: 'purpose', label: 'For', options: PAYMENT_PURPOSE_OPTIONS },
  { name: 'method', label: 'Paid with', options: PAYMENT_METHOD_OPTIONS },
];

/** Money we hold until both sides are happy. */
@Component({
  selector: 'purchase-escrow-status-page',
  imports: [
    ErrorMessage,
    EscrowStatusPageTable,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    PaymentWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './escrow-status-page.html',
})
export class EscrowStatusPage {
  private readonly store = inject(EscrowStore);

  protected readonly address = injectListAddress({
    sort: '-createdAt',
    filters: ['status', 'purpose', 'method'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Escrow status',
      description: 'Money we hold until both sides are happy.',
      isPrivate: true,
    }));
  }
}

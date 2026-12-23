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
import { PurchaseCardsStore } from '@marketplace/procurement/purchase-cards/data-access';
import { PurchaseCardsPageTable } from '../purchase-cards-page-table/purchase-cards-page-table';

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

/** Every card, who holds it and what is left this month. */
@Component({
  selector: 'procurement-purchase-cards-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    PaymentWays,
    PurchaseCardsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './purchase-cards-page.html',
})
export class PurchaseCardsPage {
  private readonly store = inject(PurchaseCardsStore);

  protected readonly address = injectListAddress({
    sort: '-createdAt',
    filters: ['status', 'purpose', 'method'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Purchase cards',
      description: 'Every card, who holds it and what is left this month.',
      isPrivate: true,
    }));
  }
}

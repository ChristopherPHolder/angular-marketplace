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
  ORDER_DELIVERY_MODE_OPTIONS,
  ORDER_STATUSES,
} from '@marketplace/entities/order/model';
import { OrderWays } from '@marketplace/entities/order/ui';
import { BackordersStore } from '@marketplace/fulfilment/backorders/data-access';
import { BackordersPageTable } from '../backorders-page-table/backorders-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-placedAt', label: 'Newest first' },
  { value: 'placedAt', label: 'Oldest first' },
  { value: 'subtotal', label: 'Cheapest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: ORDER_STATUSES, isMain: true },
  {
    name: 'deliveryMode',
    label: 'Handover',
    options: ORDER_DELIVERY_MODE_OPTIONS,
  },
];

/** Orders waiting for goods to arrive. */
@Component({
  selector: 'fulfilment-backorders-page',
  imports: [
    BackordersPageTable,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    OrderWays,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './backorders-page.html',
})
export class BackordersPage {
  private readonly store = inject(BackordersStore);

  protected readonly address = injectListAddress({
    sort: '-placedAt',
    filters: ['status', 'deliveryMode'],
  });
  protected readonly orders = this.store.orders(this.address.request);
  protected readonly waysToSort = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Backorders',
      description: 'Orders waiting for goods to arrive.',
      isPrivate: true,
    }));
  }
}

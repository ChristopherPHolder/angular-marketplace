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
import { DropshipStore } from '@marketplace/fulfilment/dropship/data-access';
import { DirectShipmentsPageTable } from '../direct-shipments-page-table/direct-shipments-page-table';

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

/** Orders sent on to suppliers. */
@Component({
  selector: 'fulfilment-direct-shipments-page',
  imports: [
    DirectShipmentsPageTable,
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
  templateUrl: './direct-shipments-page.html',
})
export class DirectShipmentsPage {
  private readonly store = inject(DropshipStore);

  protected readonly address = injectListAddress({
    sort: '-placedAt',
    filters: ['status', 'deliveryMode'],
  });
  protected readonly orders = this.store.orders(this.address.request);
  protected readonly waysToSort = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Direct shipments',
      description: 'Orders sent on to suppliers.',
      isPrivate: true,
    }));
  }
}

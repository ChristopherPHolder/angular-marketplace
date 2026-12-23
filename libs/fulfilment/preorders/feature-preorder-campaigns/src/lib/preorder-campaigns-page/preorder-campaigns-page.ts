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
import { PreordersStore } from '@marketplace/fulfilment/preorders/data-access';
import { PreorderCampaignsPageTable } from '../preorder-campaigns-page-table/preorder-campaigns-page-table';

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

/** Goods people can order ahead. */
@Component({
  selector: 'fulfilment-preorder-campaigns-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    OrderWays,
    PageHeading,
    PageLayout,
    PreorderCampaignsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './preorder-campaigns-page.html',
})
export class PreorderCampaignsPage {
  private readonly store = inject(PreordersStore);

  protected readonly address = injectListAddress({
    sort: '-placedAt',
    filters: ['status', 'deliveryMode'],
  });
  protected readonly orders = this.store.orders(this.address.request);
  protected readonly waysToSort = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Preorder campaigns',
      description: 'Goods people can order ahead.',
      isPrivate: true,
    }));
  }
}

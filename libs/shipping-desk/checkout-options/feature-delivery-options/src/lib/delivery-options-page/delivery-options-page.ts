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
import { CARRIER_STATUSES } from '@marketplace/entities/carrier/model';
import { CarrierWays } from '@marketplace/entities/carrier/ui';
import { CheckoutOptionsStore } from '@marketplace/shipping-desk/checkout-options/data-access';
import { DeliveryOptionsPageTable } from '../delivery-options-page-table/delivery-options-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-maxWeight', label: 'Heaviest parcel: highest first' },
  { value: '-onTime', label: 'On time: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CARRIER_STATUSES, isMain: true },
];

/** What checkout offers, and when. */
@Component({
  selector: 'shipping-desk-delivery-options-page',
  imports: [
    CarrierWays,
    DeliveryOptionsPageTable,
    ErrorMessage,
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
  templateUrl: './delivery-options-page.html',
})
export class DeliveryOptionsPage {
  private readonly store = inject(CheckoutOptionsStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly carriers = this.store.carriers(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Delivery options',
      description: 'What checkout offers, and when.',
      isPrivate: true,
    }));
  }
}

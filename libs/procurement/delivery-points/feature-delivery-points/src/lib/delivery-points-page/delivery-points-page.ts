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
import { ADDRESS_USE_OPTIONS } from '@marketplace/entities/address/model';
import { AddressWays } from '@marketplace/entities/address/ui';
import { DeliveryPointsStore } from '@marketplace/procurement/delivery-points/data-access';
import { DeliveryPointsPageTable } from '../delivery-points-page-table/delivery-points-page-table';

const ORDERS: readonly ListOrder[] = [{ value: 'label', label: 'From A to Z' }];
const FILTERS: readonly ListFilter[] = [
  { name: 'use', label: 'Used for', options: ADDRESS_USE_OPTIONS },
];

/** Docks, desks and depots where your company receives. */
@Component({
  selector: 'procurement-delivery-points-page',
  imports: [
    AddressWays,
    DeliveryPointsPageTable,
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
  templateUrl: './delivery-points-page.html',
})
export class DeliveryPointsPage {
  private readonly store = inject(DeliveryPointsStore);

  protected readonly address = injectListAddress({
    sort: 'label',
    filters: ['use'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Delivery points',
      description: 'Docks, desks and depots where your company receives.',
      isPrivate: true,
    }));
  }
}

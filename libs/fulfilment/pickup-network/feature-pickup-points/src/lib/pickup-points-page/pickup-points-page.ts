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
import { PickupNetworkStore } from '@marketplace/fulfilment/pickup-network/data-access';
import { PickupPointsPageTable } from '../pickup-points-page-table/pickup-points-page-table';

const ORDERS: readonly ListOrder[] = [{ value: 'label', label: 'From A to Z' }];
const FILTERS: readonly ListFilter[] = [
  { name: 'use', label: 'Used for', options: ADDRESS_USE_OPTIONS },
];

/** Where parcels wait to be collected. */
@Component({
  selector: 'fulfilment-pickup-points-page',
  imports: [
    AddressWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    PickupPointsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './pickup-points-page.html',
})
export class PickupPointsPage {
  private readonly store = inject(PickupNetworkStore);

  protected readonly address = injectListAddress({
    sort: 'label',
    filters: ['use'],
  });
  protected readonly addresses = this.store.addresses(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Pickup points',
      description: 'Where parcels wait to be collected.',
      isPrivate: true,
    }));
  }
}

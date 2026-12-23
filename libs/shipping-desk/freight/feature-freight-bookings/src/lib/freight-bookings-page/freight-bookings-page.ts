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
  SHIPMENT_DIRECTION_OPTIONS,
  SHIPMENT_STATUSES,
} from '@marketplace/entities/shipment/model';
import { ShipmentWays } from '@marketplace/entities/shipment/ui';
import { FreightStore } from '@marketplace/shipping-desk/freight/data-access';
import { FreightBookingsPageTable } from '../freight-bookings-page-table/freight-bookings-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-sentAt', label: 'Newest first' },
  { value: 'sentAt', label: 'Oldest first' },
  { value: '-weight', label: 'Weight: highest first' },
  { value: '-parcels', label: 'Parcels: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: SHIPMENT_STATUSES, isMain: true },
  {
    name: 'direction',
    label: 'Direction',
    options: SHIPMENT_DIRECTION_OPTIONS,
  },
];

/** Loads booked and on the road. */
@Component({
  selector: 'shipping-desk-freight-bookings-page',
  imports: [
    ErrorMessage,
    FreightBookingsPageTable,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    ShipmentWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './freight-bookings-page.html',
})
export class FreightBookingsPage {
  private readonly store = inject(FreightStore);

  protected readonly address = injectListAddress({
    sort: '-sentAt',
    filters: ['status', 'direction'],
  });
  protected readonly shipments = this.store.shipments(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Freight bookings',
      description: 'Loads booked and on the road.',
      isPrivate: true,
    }));
  }
}

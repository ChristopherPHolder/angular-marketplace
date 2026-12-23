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
import { VendorReturnsStore } from '@marketplace/returns-center/vendor-returns/data-access';
import { VendorReturnsPageTable } from '../vendor-returns-page-table/vendor-returns-page-table';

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

/** Goods on their way back to suppliers. */
@Component({
  selector: 'returns-center-vendor-returns-page',
  imports: [
    ErrorMessage,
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
    VendorReturnsPageTable,
  ],
  templateUrl: './vendor-returns-page.html',
})
export class VendorReturnsPage {
  private readonly store = inject(VendorReturnsStore);

  protected readonly address = injectListAddress({
    sort: '-sentAt',
    filters: ['status', 'direction'],
  });
  protected readonly shipments = this.store.shipments(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Vendor returns',
      description: 'Goods on their way back to suppliers.',
      isPrivate: true,
    }));
  }
}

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
import { GoodsReceiptStore } from '@marketplace/procurement/goods-receipt/data-access';
import { ExpectedReceiptsPageTable } from '../expected-receipts-page-table/expected-receipts-page-table';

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

/** Deliveries on their way, soonest first. */
@Component({
  selector: 'procurement-expected-receipts-page',
  imports: [
    ErrorMessage,
    ExpectedReceiptsPageTable,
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
  templateUrl: './expected-receipts-page.html',
})
export class ExpectedReceiptsPage {
  private readonly store = inject(GoodsReceiptStore);

  protected readonly address = injectListAddress({
    sort: '-sentAt',
    filters: ['status', 'direction'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Expected receipts',
      description: 'Deliveries on their way, soonest first.',
      isPrivate: true,
    }));
  }
}

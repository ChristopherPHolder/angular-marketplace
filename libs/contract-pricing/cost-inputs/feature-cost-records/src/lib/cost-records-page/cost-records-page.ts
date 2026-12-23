import { Component, inject } from '@angular/core';
import { CostInputsStore } from '@marketplace/contract-pricing/cost-inputs/data-access';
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
import { SUPPLIER_PRICE_STATUSES } from '@marketplace/entities/supplier-price/model';
import { SupplierPriceWays } from '@marketplace/entities/supplier-price/ui';
import { CostRecordsPageTable } from '../cost-records-page-table/cost-records-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'price', label: 'Cheapest first' },
  { value: '-minimumQuantity', label: 'From this many: highest first' },
  { value: '-deliveryDays', label: 'Delivers within: highest first' },
  { value: '-updatedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: SUPPLIER_PRICE_STATUSES,
    isMain: true,
  },
];

/** Purchase prices by product and supplier. */
@Component({
  selector: 'contract-pricing-cost-records-page',
  imports: [
    CostRecordsPageTable,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    SupplierPriceWays,
    TextPipe,
  ],
  templateUrl: './cost-records-page.html',
})
export class CostRecordsPage {
  private readonly store = inject(CostInputsStore);

  protected readonly address = injectListAddress({
    sort: 'price',
    filters: ['status'],
  });
  protected readonly supplierPrices = this.store.supplierPrices(
    this.address.request,
  );
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Cost records',
      description: 'Purchase prices by product and supplier.',
      isPrivate: true,
    }));
  }
}

import { Component, inject } from '@angular/core';
import { CustomerPricesStore } from '@marketplace/contract-pricing/customer-prices/data-access';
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
  COMPANY_INDUSTRY_OPTIONS,
  COMPANY_STATUSES,
} from '@marketplace/entities/company/model';
import { CompanyWays } from '@marketplace/entities/company/ui';
import { CustomerPricesPageTable } from '../customer-prices-page-table/customer-prices-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-since', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: COMPANY_STATUSES, isMain: true },
  { name: 'industry', label: 'Industry', options: COMPANY_INDUSTRY_OPTIONS },
];

/** Customers with their own prices. */
@Component({
  selector: 'contract-pricing-customer-prices-page',
  imports: [
    CompanyWays,
    CustomerPricesPageTable,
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
  templateUrl: './customer-prices-page.html',
})
export class CustomerPricesPage {
  private readonly store = inject(CustomerPricesStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'industry'],
  });
  protected readonly companies = this.store.companies(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Customer prices',
      description: 'Customers with their own prices.',
      isPrivate: true,
    }));
  }
}

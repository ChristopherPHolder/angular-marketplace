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
  COMPANY_INDUSTRY_OPTIONS,
  COMPANY_STATUSES,
} from '@marketplace/entities/company/model';
import { CompanyWays } from '@marketplace/entities/company/ui';
import { PaymentTermsStore } from '@marketplace/organization/payment-terms/data-access';
import { PaymentTermsPageTable } from '../payment-terms-page-table/payment-terms-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-since', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: COMPANY_STATUSES, isMain: true },
  { name: 'industry', label: 'Industry', options: COMPANY_INDUSTRY_OPTIONS },
];

/** Terms agreed for each account. */
@Component({
  selector: 'organization-payment-terms-page',
  imports: [
    CompanyWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    PaymentTermsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './payment-terms-page.html',
})
export class PaymentTermsPage {
  private readonly store = inject(PaymentTermsStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'industry'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Payment terms',
      description: 'Terms agreed for each account.',
      isPrivate: true,
    }));
  }
}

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
  POLICY_AREA_OPTIONS,
  POLICY_STATUSES,
} from '@marketplace/entities/policy/model';
import { PolicyWays } from '@marketplace/entities/policy/ui';
import { PolicyCenterStore } from '@marketplace/seller-success/policy-center/data-access';
import { SellingPoliciesPageTable } from '../selling-policies-page-table/selling-policies-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'title', label: 'From A to Z' },
  { value: '-version', label: 'Version: highest first' },
  { value: '-effectiveAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: POLICY_STATUSES, isMain: true },
  { name: 'area', label: 'Area', options: POLICY_AREA_OPTIONS },
];

/** Every rule, newest changes first. */
@Component({
  selector: 'seller-success-selling-policies-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    PolicyWays,
    SellingPoliciesPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './selling-policies-page.html',
})
export class SellingPoliciesPage {
  private readonly store = inject(PolicyCenterStore);

  protected readonly address = injectListAddress({
    sort: 'title',
    filters: ['status', 'area'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Selling policies',
      description: 'Every rule, newest changes first.',
      isPrivate: true,
    }));
  }
}

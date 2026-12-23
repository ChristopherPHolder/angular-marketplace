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
import { CATEGORY_STATUSES } from '@marketplace/entities/category/model';
import { CategoryWays } from '@marketplace/entities/category/ui';
import { PoliciesStore } from '@marketplace/returns-center/policies/data-access';
import { ReturnPoliciesPageTable } from '../return-policies-page-table/return-policies-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'position', label: 'Position: lowest first' },
  { value: '-position', label: 'Position: highest first' },
  { value: '-listings', label: 'Listings: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CATEGORY_STATUSES, isMain: true },
];

/** Rules for each category and market. */
@Component({
  selector: 'returns-center-return-policies-page',
  imports: [
    CategoryWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    ReturnPoliciesPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './return-policies-page.html',
})
export class ReturnPoliciesPage {
  private readonly store = inject(PoliciesStore);

  protected readonly address = injectListAddress({
    sort: 'position',
    filters: ['status'],
  });
  protected readonly categories = this.store.categories(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Return policies',
      description: 'Rules for each category and market.',
      isPrivate: true,
    }));
  }
}

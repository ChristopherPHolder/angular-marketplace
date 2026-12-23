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
  SELLER_KIND_OPTIONS,
  SELLER_STATUSES,
} from '@marketplace/entities/seller/model';
import { SellerWays } from '@marketplace/entities/seller/ui';
import { AccountHealthStore } from '@marketplace/seller-success/account-health/data-access';
import { HealthIssuesPageTable } from '../health-issues-page-table/health-issues-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-rating', label: 'Rating: highest first' },
  { value: 'rating', label: 'Rating: lowest first' },
  { value: '-reviews', label: 'Reviews: highest first' },
  { value: '-sales', label: 'Sales: highest first' },
  { value: '-answersWithin', label: 'Usually answers within: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: SELLER_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: SELLER_KIND_OPTIONS },
];

/** Problems that affect your standing. */
@Component({
  selector: 'seller-success-health-issues-page',
  imports: [
    ErrorMessage,
    HealthIssuesPageTable,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    SellerWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './health-issues-page.html',
})
export class HealthIssuesPage {
  private readonly store = inject(AccountHealthStore);

  protected readonly address = injectListAddress({
    sort: '-rating',
    filters: ['status', 'kind'],
  });
  protected readonly sellers = this.store.sellers(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Health issues',
      description: 'Problems that affect your standing.',
      isPrivate: true,
    }));
  }
}

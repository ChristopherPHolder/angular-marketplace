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
  SUBSCRIPTION_PERIOD_OPTIONS,
  SUBSCRIPTION_STATUSES,
} from '@marketplace/entities/subscription/model';
import { SubscriptionWays } from '@marketplace/entities/subscription/ui';
import { RevenueSchedulesStore } from '@marketplace/recurring/revenue-schedules/data-access';
import { RevenueSchedulesPageTable } from '../revenue-schedules-page-table/revenue-schedules-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'nextAt', label: 'Oldest first' },
  { value: '-nextAt', label: 'Newest first' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-quantity', label: 'How many: highest first' },
  { value: '-payments', label: 'Payments so far: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: SUBSCRIPTION_STATUSES,
    isMain: true,
  },
  { name: 'period', label: 'Paid', options: SUBSCRIPTION_PERIOD_OPTIONS },
];

/** Subscriptions with revenue spread over time. */
@Component({
  selector: 'recurring-revenue-schedules-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    RevenueSchedulesPageTable,
    Slot,
    SubscriptionWays,
    TextPipe,
  ],
  templateUrl: './revenue-schedules-page.html',
})
export class RevenueSchedulesPage {
  private readonly store = inject(RevenueSchedulesStore);

  protected readonly address = injectListAddress({
    sort: 'nextAt',
    filters: ['status', 'period'],
  });
  protected readonly subscriptions = this.store.subscriptions(
    this.address.request,
  );
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Revenue schedules',
      description: 'Subscriptions with revenue spread over time.',
      isPrivate: true,
    }));
  }
}

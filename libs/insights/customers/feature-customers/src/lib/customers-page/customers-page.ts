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
import { USER_STATUSES } from '@marketplace/entities/user/model';
import { UserWays } from '@marketplace/entities/user/ui';
import { CustomersStore } from '@marketplace/insights/customers/data-access';
import { CustomersPageTable } from '../customers-page-table/customers-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-joinedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: USER_STATUSES, isMain: true },
];

/** Who bought from you. */
@Component({
  selector: 'insights-customers-page',
  imports: [
    CustomersPageTable,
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
    UserWays,
  ],
  templateUrl: './customers-page.html',
})
export class CustomersPage {
  private readonly store = inject(CustomersStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
    always: { role: 'member' },
  });
  protected readonly users = this.store.users(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Customers',
      description: 'Who bought from you.',
      isPrivate: true,
    }));
  }
}

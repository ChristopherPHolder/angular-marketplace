import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { UserSkeleton } from '@marketplace/entities/user/ui';
import { CustomersStore } from '@marketplace/insights/customers/data-access';
import { CustomersPageFilterBar } from '../customers-page-filter-bar/customers-page-filter-bar';
import { CustomersPageTable } from '../customers-page-table/customers-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-purchases', label: 'Purchases: highest first' },
  { value: '-joinedAt', label: 'Newest first' },
];

/** Who bought from you. */
@Component({
  selector: 'insights-customers-page',
  imports: [
    CustomersPageFilterBar,
    CustomersPageTable,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    PageHeading,
    PageLayout,
    Slot,
    UserSkeleton,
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

  constructor() {
    describePage(() => ({
      title: 'Customers',
      description: 'Who bought from you.',
      isPrivate: true,
    }));
  }
}

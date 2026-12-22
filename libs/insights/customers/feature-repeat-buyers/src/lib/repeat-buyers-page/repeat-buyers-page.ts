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
import { RepeatBuyersPageFilterBar } from '../repeat-buyers-page-filter-bar/repeat-buyers-page-filter-bar';
import { RepeatBuyersPageTable } from '../repeat-buyers-page-table/repeat-buyers-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-purchases', label: 'Purchases: highest first' },
  { value: '-joinedAt', label: 'Newest first' },
];

/** They came back. Say thank you. */
@Component({
  selector: 'insights-repeat-buyers-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    PageHeading,
    PageLayout,
    RepeatBuyersPageFilterBar,
    RepeatBuyersPageTable,
    Slot,
    UserSkeleton,
  ],
  templateUrl: './repeat-buyers-page.html',
})
export class RepeatBuyersPage {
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
      title: 'Repeat buyers',
      description: 'They came back. Say thank you.',
      isPrivate: true,
    }));
  }
}

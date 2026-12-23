import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BulkActions,
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import {
  ListFilter,
  NOTHING_SELECTED,
  Selection,
} from '@marketplace/core/tables/util';
import { PortfoliosStore } from '@marketplace/customers/portfolios/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  USER_ROLE_OPTIONS,
  USER_STATUSES,
} from '@marketplace/entities/user/model';
import { UserWays } from '@marketplace/entities/user/ui';
import { MyCustomersPageTable } from '../my-customers-page-table/my-customers-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-joinedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: USER_STATUSES, isMain: true },
  { name: 'role', label: 'Role', options: USER_ROLE_OPTIONS },
];

/** Customers in your care, with the latest contact. */
@Component({
  selector: 'customers-my-customers-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MyCustomersPageTable,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    UserWays,
  ],
  templateUrl: './my-customers-page.html',
})
export class MyCustomersPage {
  private readonly store = inject(PortfoliosStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('customers.portfolios.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'role'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);

  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'My customers',
      description: 'Customers in your care, with the latest contact.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}

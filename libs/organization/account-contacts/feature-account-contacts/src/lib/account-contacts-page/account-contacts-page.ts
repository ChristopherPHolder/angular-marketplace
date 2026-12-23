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
  USER_ROLE_OPTIONS,
  USER_STATUSES,
} from '@marketplace/entities/user/model';
import { UserWays } from '@marketplace/entities/user/ui';
import { AccountContactsStore } from '@marketplace/organization/account-contacts/data-access';
import { AccountContactsPageTable } from '../account-contacts-page-table/account-contacts-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-joinedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: USER_STATUSES, isMain: true },
  { name: 'role', label: 'Role', options: USER_ROLE_OPTIONS },
];

/** Who to call for orders, bills and problems. */
@Component({
  selector: 'organization-account-contacts-page',
  imports: [
    AccountContactsPageTable,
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
  templateUrl: './account-contacts-page.html',
})
export class AccountContactsPage {
  private readonly store = inject(AccountContactsStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'role'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Account contacts',
      description: 'Who to call for orders, bills and problems.',
      isPrivate: true,
    }));
  }
}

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
import { AbuseScreeningStore } from '@marketplace/returns-center/abuse-screening/data-access';
import { FlaggedReturnersPageTable } from '../flagged-returners-page-table/flagged-returners-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-joinedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: USER_STATUSES, isMain: true },
  { name: 'role', label: 'Role', options: USER_ROLE_OPTIONS },
];

/** Accounts with unusual return patterns. */
@Component({
  selector: 'returns-center-flagged-returners-page',
  imports: [
    ErrorMessage,
    FlaggedReturnersPageTable,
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
  templateUrl: './flagged-returners-page.html',
})
export class FlaggedReturnersPage {
  private readonly store = inject(AbuseScreeningStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'role'],
  });
  protected readonly users = this.store.users(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Flagged returners',
      description: 'Accounts with unusual return patterns.',
      isPrivate: true,
    }));
  }
}

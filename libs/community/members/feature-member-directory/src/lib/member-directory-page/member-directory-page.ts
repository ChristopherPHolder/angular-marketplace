import { Component, inject } from '@angular/core';
import { MembersStore } from '@marketplace/community/members/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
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
import { USER_ROLE_OPTIONS } from '@marketplace/entities/user/model';
import { UserCard, UserWays } from '@marketplace/entities/user/ui';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-joinedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'role', label: 'Role', options: USER_ROLE_OPTIONS },
];

/** Everyone who said hello. */
@Component({
  selector: 'community-member-directory-page',
  imports: [
    Arrangement,
    Each,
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
    UserCard,
    UserWays,
  ],
  templateUrl: './member-directory-page.html',
})
export class MemberDirectoryPage {
  private readonly store = inject(MembersStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['role'],
    always: { status: 'active' },
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Member directory',
      description: 'Everyone who said hello.',
    }));
  }
}

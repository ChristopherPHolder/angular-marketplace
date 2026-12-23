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
import { ReferralProgramStore } from '@marketplace/rewards/referral-program/data-access';
import { ReferralsPageTable } from '../referrals-page-table/referrals-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-joinedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: USER_STATUSES, isMain: true },
  { name: 'role', label: 'Role', options: USER_ROLE_OPTIONS },
];

/** Invitations and what became of them. */
@Component({
  selector: 'rewards-referrals-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    ReferralsPageTable,
    Slot,
    TextPipe,
    UserWays,
  ],
  templateUrl: './referrals-page.html',
})
export class ReferralsPage {
  private readonly store = inject(ReferralProgramStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'role'],
  });
  protected readonly users = this.store.users(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Referrals',
      description: 'Invitations and what became of them.',
      isPrivate: true,
    }));
  }
}

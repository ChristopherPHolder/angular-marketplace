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
import { CustomersStore } from '@marketplace/insights/customers/data-access';
import { RepeatBuyersPageTable } from '../repeat-buyers-page-table/repeat-buyers-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-purchases', label: 'Purchases: highest first' },
  { value: '-joinedAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: USER_STATUSES, isMain: true },
];

/** They came back. Say thank you. */
@Component({
  selector: 'insights-repeat-buyers-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    RepeatBuyersPageTable,
    Slot,
    TextPipe,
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
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Repeat buyers',
      description: 'They came back. Say thank you.',
      isPrivate: true,
    }));
  }
}

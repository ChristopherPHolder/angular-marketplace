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
  CONTRACT_KIND_OPTIONS,
  CONTRACT_STATUSES,
} from '@marketplace/entities/contract/model';
import { ContractWays } from '@marketplace/entities/contract/ui';
import { SavingsStore } from '@marketplace/procurement/savings/data-access';
import { SavingsProjectsPageTable } from '../savings-projects-page-table/savings-projects-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'endsAt', label: 'Oldest first' },
  { value: '-endsAt', label: 'Newest first' },
  { value: 'value', label: 'Cheapest first' },
  { value: '-noticeDays', label: 'Notice: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CONTRACT_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: CONTRACT_KIND_OPTIONS },
];

/** Every initiative, its owner and what it should save. */
@Component({
  selector: 'procurement-savings-projects-page',
  imports: [
    ContractWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    SavingsProjectsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './savings-projects-page.html',
})
export class SavingsProjectsPage {
  private readonly store = inject(SavingsStore);

  protected readonly address = injectListAddress({
    sort: 'endsAt',
    filters: ['status', 'kind'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Savings projects',
      description: 'Every initiative, its owner and what it should save.',
      isPrivate: true,
    }));
  }
}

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
  TASK_KIND_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  TASK_STATUSES,
} from '@marketplace/entities/task/model';
import { TaskWays } from '@marketplace/entities/task/ui';
import { SupplierChangesStore } from '@marketplace/sourcing/supplier-changes/data-access';
import { ChangeRequestsPageTable } from '../change-requests-page-table/change-requests-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'dueAt', label: 'Oldest first' },
  { value: '-dueAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: TASK_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: TASK_KIND_OPTIONS },
  { name: 'priority', label: 'Priority', options: TASK_PRIORITY_OPTIONS },
];

/** Changes suppliers asked for, waiting to be checked. */
@Component({
  selector: 'sourcing-change-requests-page',
  imports: [
    ChangeRequestsPageTable,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TaskWays,
    TextPipe,
  ],
  templateUrl: './change-requests-page.html',
})
export class ChangeRequestsPage {
  private readonly store = inject(SupplierChangesStore);

  protected readonly address = injectListAddress({
    sort: 'dueAt',
    filters: ['status', 'kind', 'priority'],
  });
  protected readonly tasks = this.store.tasks(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Change requests',
      description: 'Changes suppliers asked for, waiting to be checked.',
      isPrivate: true,
    }));
  }
}

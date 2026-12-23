import { Component, inject } from '@angular/core';
import { ApprovalsStore } from '@marketplace/automation/approvals/data-access';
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
import { MyApprovalsPageTable } from '../my-approvals-page-table/my-approvals-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'dueAt', label: 'Oldest first' },
  { value: '-dueAt', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: TASK_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: TASK_KIND_OPTIONS },
  { name: 'priority', label: 'Priority', options: TASK_PRIORITY_OPTIONS },
];

/** What waits for your yes, the most urgent first. */
@Component({
  selector: 'automation-my-approvals-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MyApprovalsPageTable,
    PageHeading,
    PageLayout,
    Slot,
    TaskWays,
    TextPipe,
  ],
  templateUrl: './my-approvals-page.html',
})
export class MyApprovalsPage {
  private readonly store = inject(ApprovalsStore);

  protected readonly address = injectListAddress({
    sort: 'dueAt',
    filters: ['status', 'kind', 'priority'],
  });
  protected readonly tasks = this.store.tasks(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'My approvals',
      description: 'What waits for your yes, the most urgent first.',
      isPrivate: true,
    }));
  }
}

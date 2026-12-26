import { Component, computed, inject } from '@angular/core';
import { RunsStore } from '@marketplace/automation/runs/data-access';
import { RunList } from '@marketplace/automation/runs/ui';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ItemsSkeleton,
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
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import type { ListFilter } from '@marketplace/core/tables/util';
import { Chip } from '@marketplace/design-system/chip';
import { WORKFLOW_RUN_STATUSES } from '@marketplace/entities/workflow-run/model';

/** Everything that happened by itself, the newest first. */
@Component({
  selector: 'automation-runs-page',
  imports: [
    Chip,
    ErrorMessage,
    ItemsSkeleton,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    PageHeading,
    PageLayout,
    RunList,
    Slot,
    TextPipe,
  ],
  templateUrl: './runs-page.html',
})
export class RunsPage {
  private readonly store = inject(RunsStore);

  protected readonly address = injectListAddress({
    sort: '-startedAt',
    filters: ['status', 'workflowId'],
  });
  protected readonly runs = keepShowing(this.store.list(this.address.request));
  private readonly workflow = this.store.workflowOf(() => {
    const { workflowId } = this.address.filters();
    return typeof workflowId === 'string' && workflowId
      ? workflowId
      : undefined;
  });
  /** Somebody came from this one, and only wants to see its runs. */
  protected readonly workflowName = computed(() =>
    this.workflow.hasValue() ? this.workflow.value().name : undefined,
  );
  protected readonly orders = [
    { value: '-startedAt', label: 'Newest first' },
    { value: 'startedAt', label: 'Oldest first' },
    { value: 'workflowName', label: 'By name' },
  ];
  protected readonly fields: readonly ListFilter[] = [
    {
      name: 'status',
      label: 'How it went',
      options: WORKFLOW_RUN_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Runs',
      description: 'What happened by itself, and how it went.',
      isPrivate: true,
    }));
  }
}

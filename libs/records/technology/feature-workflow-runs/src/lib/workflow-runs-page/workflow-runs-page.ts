import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  WorkflowRunLoader,
  WorkflowRunRepository,
} from '@marketplace/entities/workflow-run/data-access';
import {
  WORKFLOW_RUN_STATUSES,
  WorkflowRunDraft,
} from '@marketplace/entities/workflow-run/model';
import {
  WorkflowRunWays,
  WorkflowRunRow,
} from '@marketplace/entities/workflow-run/ui';

/** Every record of this kind: runs. */
@Component({
  selector: 'records-workflow-runs-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    WorkflowRunRow,
    WorkflowRunWays,
  ],
  templateUrl: './workflow-runs-page.html',
  styleUrl: './workflow-runs-page.scss',
})
export class WorkflowRunsPage {
  private readonly repository = inject(WorkflowRunRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.technology.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-startedAt',
    filters: ['status'],
  });
  protected readonly list = inject(WorkflowRunLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: '-startedAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: WORKFLOW_RUN_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Runs',
      description: 'Every record of this kind: runs.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<WorkflowRunDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}

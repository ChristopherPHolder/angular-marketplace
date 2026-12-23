import { Component, computed, inject, signal } from '@angular/core';
import { TemplatesStore } from '@marketplace/automation/templates/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  BulkActions,
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import {
  ListFilter,
  NOTHING_SELECTED,
  Selection,
} from '@marketplace/core/tables/util';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  WORKFLOW_KIND_OPTIONS,
  WORKFLOW_STATUSES,
  WORKFLOW_TEAM_OPTIONS,
} from '@marketplace/entities/workflow/model';
import { WorkflowWays } from '@marketplace/entities/workflow/ui';
import { WorkflowTemplatesPageTable } from '../workflow-templates-page-table/workflow-templates-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-limitPerHour', label: 'Most runs in an hour: highest first' },
  { value: '-minutesSaved', label: 'Minutes one run saves: highest first' },
  { value: '-version', label: 'Version: highest first' },
  { value: '-runs', label: 'Runs so far: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: WORKFLOW_STATUSES, isMain: true },
  { name: 'kind', label: 'Kind', options: WORKFLOW_KIND_OPTIONS },
  { name: 'team', label: 'Team', options: WORKFLOW_TEAM_OPTIONS },
];

/** Good starting points, for the jobs that come up every week. */
@Component({
  selector: 'automation-workflow-templates-page',
  imports: [
    Alert,
    BulkActions,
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
    WorkflowTemplatesPageTable,
    WorkflowWays,
  ],
  templateUrl: './workflow-templates-page.html',
})
export class WorkflowTemplatesPage {
  private readonly store = inject(TemplatesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('automation.templates.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'kind', 'team'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  protected readonly nothing = NOTHING_SELECTED;
  protected readonly chosen = signal<Selection>(NOTHING_SELECTED);

  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Workflow templates',
      description:
        'Good starting points, for the jobs that come up every week.',
      isPrivate: true,
    }));
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
}

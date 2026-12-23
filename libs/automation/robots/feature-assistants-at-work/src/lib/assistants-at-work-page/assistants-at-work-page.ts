import { Component, computed, inject, signal } from '@angular/core';
import { RobotsStore } from '@marketplace/automation/robots/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { sharedSteps } from '@marketplace/core/processes/util';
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
  WorkflowStatus,
} from '@marketplace/entities/workflow/model';
import { WorkflowWays } from '@marketplace/entities/workflow/ui';
import { AssistantsAtWorkPageTable } from '../assistants-at-work-page-table/assistants-at-work-page-table';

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

/** What each assistant did today, and what it passed on to a person. */
@Component({
  selector: 'automation-assistants-at-work-page',
  imports: [
    Alert,
    AssistantsAtWorkPageTable,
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
    WorkflowWays,
  ],
  templateUrl: './assistants-at-work-page.html',
})
export class AssistantsAtWorkPage {
  private readonly store = inject(RobotsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('automation.robots.manage'),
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
  protected readonly chosenOnes = computed(() =>
    this.list.hasValue()
      ? this.list.value().items.filter(({ id }) => this.chosen().has(id))
      : [],
  );
  protected readonly steps = computed(() =>
    sharedSteps(this.chosenOnes(), (one) => this.store.steps(one)),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Assistants at work',
      description:
        'What each assistant did today, and what it passed on to a person.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: WorkflowStatus): Promise<void> {
    const possible = this.chosenOnes().filter((one) =>
      this.store.steps(one).some(({ value }) => value === status),
    );
    const isDone = await this.work.run(() =>
      Promise.all(possible.map((one) => this.store.move(one, status))),
    );
    if (isDone) this.chosen.set(NOTHING_SELECTED);
  }

  protected async removeAll(): Promise<void> {
    if (await this.work.run(() => this.store.remove(this.chosen())))
      this.chosen.set(NOTHING_SELECTED);
  }
  protected moveThese(
    ids: readonly string[],
    status: WorkflowStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

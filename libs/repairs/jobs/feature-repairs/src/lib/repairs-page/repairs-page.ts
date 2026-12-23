import { Component, computed, inject, signal } from '@angular/core';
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
  REPAIR_STATUSES,
  RepairStatus,
} from '@marketplace/entities/repair/model';
import { RepairWays } from '@marketplace/entities/repair/ui';
import { JobsStore } from '@marketplace/repairs/jobs/data-access';
import { RepairsPageTable } from '../repairs-page-table/repairs-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-receivedAt', label: 'Newest first' },
  { value: 'receivedAt', label: 'Oldest first' },
  { value: '-minutesWorked', label: 'Worked: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: REPAIR_STATUSES, isMain: true },
];

/** Every job with its promised date. */
@Component({
  selector: 'repairs-repairs-page',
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
    RepairWays,
    RepairsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './repairs-page.html',
})
export class RepairsPage {
  private readonly store = inject(JobsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('repairs.jobs.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-receivedAt',
    filters: ['status'],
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
      title: 'Repairs',
      description: 'Every job with its promised date.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: RepairStatus): Promise<void> {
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
    status: RepairStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

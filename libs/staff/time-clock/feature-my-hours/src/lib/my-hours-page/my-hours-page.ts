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
  TIME_ENTRY_SOURCE_OPTIONS,
  TIME_ENTRY_STATUSES,
  TimeEntryStatus,
} from '@marketplace/entities/time-entry/model';
import { TimeEntryWays } from '@marketplace/entities/time-entry/ui';
import { TimeClockStore } from '@marketplace/staff/time-clock/data-access';
import { MyHoursPageTable } from '../my-hours-page-table/my-hours-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-startedAt', label: 'Newest first' },
  { value: 'startedAt', label: 'Oldest first' },
  { value: '-breakMinutes', label: 'Break: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: TIME_ENTRY_STATUSES,
    isMain: true,
  },
  { name: 'source', label: 'Recorded by', options: TIME_ENTRY_SOURCE_OPTIONS },
];

/** Every entry, and whether it is approved. */
@Component({
  selector: 'staff-my-hours-page',
  imports: [
    Alert,
    BulkActions,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MyHoursPageTable,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    TimeEntryWays,
  ],
  templateUrl: './my-hours-page.html',
})
export class MyHoursPage {
  private readonly store = inject(TimeClockStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('staff.time-clock.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-startedAt',
    filters: ['status', 'source'],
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
      title: 'My hours',
      description: 'Every entry, and whether it is approved.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: TimeEntryStatus): Promise<void> {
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
    status: TimeEntryStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

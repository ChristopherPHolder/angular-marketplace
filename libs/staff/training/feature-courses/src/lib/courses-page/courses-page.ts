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
  TRAINING_STATUSES,
  TRAINING_TOPIC_OPTIONS,
  TrainingStatus,
} from '@marketplace/entities/training/model';
import { TrainingWays } from '@marketplace/entities/training/ui';
import { TrainingStore } from '@marketplace/staff/training/data-access';
import { CoursesPageTable } from '../courses-page-table/courses-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'dueAt', label: 'Oldest first' },
  { value: '-dueAt', label: 'Newest first' },
  { value: '-hours', label: 'Takes: highest first' },
  { value: '-validMonths', label: 'Valid for: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: TRAINING_STATUSES, isMain: true },
  { name: 'topic', label: 'Topic', options: TRAINING_TOPIC_OPTIONS },
];

/** Every course, with who has to take it and by when. */
@Component({
  selector: 'staff-courses-page',
  imports: [
    Alert,
    BulkActions,
    CoursesPageTable,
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
    TrainingWays,
  ],
  templateUrl: './courses-page.html',
})
export class CoursesPage {
  private readonly store = inject(TrainingStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('staff.training.manage'),
  );
  protected readonly address = injectListAddress({
    sort: 'dueAt',
    filters: ['status', 'topic'],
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
      title: 'Courses',
      description: 'Every course, with who has to take it and by when.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: TrainingStatus): Promise<void> {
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
    status: TrainingStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

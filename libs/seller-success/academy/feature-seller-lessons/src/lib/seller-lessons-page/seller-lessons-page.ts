import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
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
  COURSE_LEVEL_OPTIONS,
  COURSE_STATUSES,
  CourseStatus,
} from '@marketplace/entities/course/model';
import { CourseWays } from '@marketplace/entities/course/ui';
import { AcademyStore } from '@marketplace/seller-success/academy/data-access';
import { SellerLessonsPageTable } from '../seller-lessons-page-table/seller-lessons-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'title', label: 'From A to Z' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-learners', label: 'Learners: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: COURSE_STATUSES, isMain: true },
  { name: 'level', label: 'Level', options: COURSE_LEVEL_OPTIONS },
];

/** Lessons from short tips to full courses. */
@Component({
  selector: 'seller-success-seller-lessons-page',
  imports: [
    Alert,
    BulkActions,
    CourseWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    SellerLessonsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './seller-lessons-page.html',
})
export class SellerLessonsPage {
  private readonly store = inject(AcademyStore);

  protected readonly address = injectListAddress({
    sort: 'title',
    filters: ['status', 'level'],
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
      title: 'Seller lessons',
      description: 'Lessons from short tips to full courses.',
      isPrivate: true,
    }));
  }

  protected async moveAll(status: CourseStatus): Promise<void> {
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
    status: CourseStatus,
  ): Promise<void> {
    this.chosen.set(new Set(ids));
    return this.moveAll(status);
  }
}

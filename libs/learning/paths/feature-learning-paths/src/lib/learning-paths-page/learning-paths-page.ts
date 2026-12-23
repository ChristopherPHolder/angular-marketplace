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
  COURSE_LEVEL_OPTIONS,
  COURSE_STATUSES,
} from '@marketplace/entities/course/model';
import { CourseWays } from '@marketplace/entities/course/ui';
import { PathsStore } from '@marketplace/learning/paths/data-access';
import { LearningPathsPageTable } from '../learning-paths-page-table/learning-paths-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'title', label: 'From A to Z' },
  { value: 'price', label: 'Cheapest first' },
  { value: '-learners', label: 'Learners: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: COURSE_STATUSES, isMain: true },
  { name: 'level', label: 'Level', options: COURSE_LEVEL_OPTIONS },
];

/** Several courses that lead to one goal. */
@Component({
  selector: 'learning-learning-paths-page',
  imports: [
    CourseWays,
    ErrorMessage,
    LearningPathsPageTable,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './learning-paths-page.html',
})
export class LearningPathsPage {
  private readonly store = inject(PathsStore);

  protected readonly address = injectListAddress({
    sort: 'title',
    filters: ['status', 'level'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Learning paths',
      description: 'Several courses that lead to one goal.',
      isPrivate: true,
    }));
  }
}

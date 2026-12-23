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
import { COURSE_PROGRESS_STATUSES } from '@marketplace/entities/course-progress/model';
import { CourseProgressWays } from '@marketplace/entities/course-progress/ui';
import { CertificatesStore } from '@marketplace/learning/certificates/data-access';
import { MyCertificatesPageTable } from '../my-certificates-page-table/my-certificates-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: '-seenAt', label: 'Newest first' },
  { value: 'seenAt', label: 'Oldest first' },
  { value: '-lessonsDone', label: 'Lessons done: highest first' },
  { value: '-lessons', label: 'Lessons: highest first' },
  { value: '-minutesSpent', label: 'Time spent: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: COURSE_PROGRESS_STATUSES,
    isMain: true,
  },
];

/** What you passed, and when. */
@Component({
  selector: 'learning-my-certificates-page',
  imports: [
    CourseProgressWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MyCertificatesPageTable,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './my-certificates-page.html',
})
export class MyCertificatesPage {
  private readonly store = inject(CertificatesStore);

  protected readonly address = injectListAddress({
    sort: '-seenAt',
    filters: ['status'],
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'My certificates',
      description: 'What you passed, and when.',
      isPrivate: true,
    }));
  }
}

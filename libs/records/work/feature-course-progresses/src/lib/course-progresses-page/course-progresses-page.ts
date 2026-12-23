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
  CourseProgressLoader,
  CourseProgressRepository,
} from '@marketplace/entities/course-progress/data-access';
import {
  COURSE_PROGRESS_STATUSES,
  CourseProgressDraft,
} from '@marketplace/entities/course-progress/model';
import {
  CourseProgressWays,
  CourseProgressRow,
} from '@marketplace/entities/course-progress/ui';

/** Every record of this kind: progress in courses. */
@Component({
  selector: 'records-course-progresses-page',
  imports: [
    Alert,
    CourseProgressRow,
    CourseProgressWays,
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
  ],
  templateUrl: './course-progresses-page.html',
  styleUrl: './course-progresses-page.scss',
})
export class CourseProgressesPage {
  private readonly repository = inject(CourseProgressRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-seenAt',
    filters: ['status'],
  });
  protected readonly list = inject(CourseProgressLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: '-seenAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: COURSE_PROGRESS_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Progress in courses',
      description: 'Every record of this kind: progress in courses.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, {
            status,
          } as Partial<CourseProgressDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}

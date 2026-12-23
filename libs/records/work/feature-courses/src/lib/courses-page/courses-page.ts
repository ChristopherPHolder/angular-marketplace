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
  CourseLoader,
  CourseRepository,
} from '@marketplace/entities/course/data-access';
import {
  COURSE_STATUSES,
  CourseDraft,
} from '@marketplace/entities/course/model';
import { CourseWays, CourseRow } from '@marketplace/entities/course/ui';

/** Every record of this kind: courses. */
@Component({
  selector: 'records-courses-page',
  imports: [
    Alert,
    CourseRow,
    CourseWays,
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
  templateUrl: './courses-page.html',
  styleUrl: './courses-page.scss',
})
export class CoursesPage {
  private readonly repository = inject(CourseRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'title',
    filters: ['status'],
  });
  protected readonly list = inject(CourseLoader).list(this.address.request);
  protected readonly orders = [{ value: 'title', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: COURSE_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Courses',
      description: 'Every record of this kind: courses.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<CourseDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}

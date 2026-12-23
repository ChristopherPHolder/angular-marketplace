import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CourseProgressLoader,
  CourseProgressRepository,
} from '@marketplace/entities/course-progress/data-access';
import {
  CourseProgress,
  CourseProgressDraft,
} from '@marketplace/entities/course-progress/model';
import {
  CourseProgressCard,
  CourseProgressHighlight,
  CourseProgressInspector,
  CourseProgressLabel,
  CourseProgressTitlePipe,
} from '@marketplace/entities/course-progress/ui';

/** One record: progress in a course, the way it looks across the market. */
@Component({
  selector: 'records-course-progress-record-page',
  imports: [
    Alert,
    CourseProgressCard,
    CourseProgressHighlight,
    CourseProgressInspector,
    CourseProgressLabel,
    CourseProgressTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './course-progress-record-page.html',
  styleUrl: './course-progress-record-page.scss',
})
export class CourseProgressRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(CourseProgressRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(CourseProgressLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Progress in a course',
      description: 'One record: progress in a course.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<CourseProgress>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(
        this.id(),
        changes as Partial<CourseProgressDraft>,
      ),
    );
    this.record.reload();
  }
}

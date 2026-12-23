import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CourseProgress,
  courseProgressTitle,
} from '@marketplace/entities/course-progress/model';
import {
  CourseProgressCard,
  CourseProgressHighlight,
  CourseProgressInspector,
  CourseProgressLabel,
  CourseProgressTitlePipe,
} from '@marketplace/entities/course-progress/ui';
import { ExercisesStore } from '@marketplace/learning/exercises/data-access';
import { ExerciseResultPageFacts } from '../exercise-result-page-facts/exercise-result-page-facts';

/** What you got right, and what to read again. */
@Component({
  selector: 'learning-exercise-result-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CourseProgressCard,
    CourseProgressHighlight,
    CourseProgressInspector,
    CourseProgressLabel,
    CourseProgressTitlePipe,
    Each,
    ExerciseResultPageFacts,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './exercise-result-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ExerciseResultPage {
  private readonly store = inject(ExercisesStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly courseProgress = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const courseProgress = this.courseProgress.hasValue()
      ? this.courseProgress.value()
      : undefined;
    return [
      { label: 'Started', at: courseProgress?.startedAt },
      { label: 'Last looked', at: courseProgress?.seenAt },
    ];
  });

  constructor() {
    describePage(() => {
      const courseProgress = this.courseProgress.hasValue()
        ? this.courseProgress.value()
        : undefined;
      return {
        title: courseProgress
          ? courseProgressTitle(courseProgress)
          : 'Exercise result',
        description: 'What you got right, and what to read again.',
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<CourseProgress>): Promise<void> {
    const courseProgress = this.courseProgress.value();
    if (!courseProgress) return;
    await this.saving.run(async () =>
      this.courseProgress.set(
        await this.store.change(courseProgress.id, changes),
      ),
    );
  }
}

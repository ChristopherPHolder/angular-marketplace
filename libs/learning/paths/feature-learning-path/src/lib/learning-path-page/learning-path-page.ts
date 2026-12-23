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
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Course, courseTitle } from '@marketplace/entities/course/model';
import {
  CourseHighlight,
  CourseInspector,
  CourseLabel,
  CourseTile,
  CourseTitlePipe,
} from '@marketplace/entities/course/ui';
import { PathsStore } from '@marketplace/learning/paths/data-access';
import { LearningPathPageFacts } from '../learning-path-page-facts/learning-path-page-facts';
import { LearningPathPageStory } from '../learning-path-page-story/learning-path-page-story';

/** The courses in order, and how far you are. */
@Component({
  selector: 'learning-learning-path-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CourseHighlight,
    CourseInspector,
    CourseLabel,
    CourseTile,
    CourseTitlePipe,
    Each,
    LearningPathPageFacts,
    LearningPathPageStory,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './learning-path-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class LearningPathPage {
  private readonly store = inject(PathsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly course = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const course = this.course.hasValue() ? this.course.value() : undefined;
      return {
        title: course ? courseTitle(course) : 'Learning path',
        description: course?.summary,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Course>): Promise<void> {
    const course = this.course.value();
    if (!course) return;
    await this.saving.run(async () =>
      this.course.set(await this.store.change(course.id, changes)),
    );
  }
}

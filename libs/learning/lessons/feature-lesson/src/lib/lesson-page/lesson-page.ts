import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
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
import { LoadingState } from '@marketplace/design-system/skeleton';
import { courseTitle } from '@marketplace/entities/course/model';
import {
  CourseHighlight,
  CourseInspector,
  CourseLabel,
  CourseTile,
  CourseTitlePipe,
} from '@marketplace/entities/course/ui';
import { LessonsStore } from '@marketplace/learning/lessons/data-access';
import { LessonPageFacts } from '../lesson-page-facts/lesson-page-facts';
import { LessonPageStory } from '../lesson-page-story/lesson-page-story';

/** Read, watch and go on where you stopped. */
@Component({
  selector: 'learning-lesson-page',
  imports: [
    ActionsMenu,
    Arrangement,
    CourseHighlight,
    CourseInspector,
    CourseLabel,
    CourseTile,
    CourseTitlePipe,
    Each,
    LessonPageFacts,
    LessonPageStory,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './lesson-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class LessonPage {
  private readonly store = inject(LessonsStore);

  protected readonly id = injectRouteId();
  protected readonly course = this.store.course(this.id);
  private readonly around = this.store.courses(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const course = this.course.hasValue() ? this.course.value() : undefined;
      return {
        title: course ? courseTitle(course) : 'Lesson',
        description: course?.summary,
        isPrivate: true,
      };
    });
  }
}

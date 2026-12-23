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
import { CatalogStore } from '@marketplace/learning/catalog/data-access';
import { CoursePagePageFacts } from '../course-page-page-facts/course-page-page-facts';
import { CoursePagePageStory } from '../course-page-page-story/course-page-page-story';

/** What you learn, how long it takes and who it is for. */
@Component({
  selector: 'learning-course-page-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CourseHighlight,
    CourseInspector,
    CourseLabel,
    CoursePagePageFacts,
    CoursePagePageStory,
    CourseTile,
    CourseTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './course-page-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class CoursePagePage {
  private readonly store = inject(CatalogStore);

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
        title: course ? courseTitle(course) : 'Course page',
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

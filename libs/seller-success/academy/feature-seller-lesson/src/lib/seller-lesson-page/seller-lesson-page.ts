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
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Course,
  CourseStatus,
  courseTitle,
} from '@marketplace/entities/course/model';
import {
  CourseHighlight,
  CourseInspector,
  CourseLabel,
  CourseTile,
  CourseTitlePipe,
} from '@marketplace/entities/course/ui';
import { AcademyStore } from '@marketplace/seller-success/academy/data-access';
import { SellerLessonPageFacts } from '../seller-lesson-page-facts/seller-lesson-page-facts';
import { SellerLessonPageStory } from '../seller-lesson-page-story/seller-lesson-page-story';

/** What you learn and how long it takes. */
@Component({
  selector: 'seller-success-seller-lesson-page',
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
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    SellerLessonPageFacts,
    SellerLessonPageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './seller-lesson-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class SellerLessonPage {
  private readonly store = inject(AcademyStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly course = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.course.hasValue() ? this.store.steps(this.course.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const course = this.course.hasValue() ? this.course.value() : undefined;
      return {
        title: course ? courseTitle(course) : 'Seller lesson',
        description: course?.summary,
        isPrivate: true,
      };
    });
  }

  protected async move(status: CourseStatus): Promise<void> {
    const course = this.course.value();
    if (!course) return;
    await this.moving.run(async () =>
      this.course.set(await this.store.move(course, status)),
    );
  }
  protected async save(changes: Partial<Course>): Promise<void> {
    const course = this.course.value();
    if (!course) return;
    await this.saving.run(async () =>
      this.course.set(await this.store.change(course.id, changes)),
    );
  }
}

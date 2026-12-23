import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CourseEditorStore } from '@marketplace/learning/course-editor/data-access';
import { courseAnswers, courseChangesFrom } from '../course-answers';
import { STEPS } from '../course-editor-steps';

/** The title, the summary, the cover and who it is for. */
@Component({
  selector: 'learning-course-editor-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './course-editor-page.html',
  styles: `
    ds-loading-state {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class CourseEditorPage {
  private readonly store = inject(CourseEditorStore);

  protected readonly id = injectRouteId();

  protected readonly course = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'learning/course-editor/course-editor',
    STEPS,
    {
      start: () =>
        this.course.hasValue() ? courseAnswers(this.course.value()) : {},
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Course editor',
      description: 'The title, the summary, the cover and who it is for.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = courseChangesFrom(
        this.flow.answers(),
        this.course.value()?.price.currency ?? 'EUR',
      );
      this.course.set(await this.store.change(this.id(), changes));
    });
  }
}

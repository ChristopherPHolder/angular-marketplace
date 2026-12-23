import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { CourseEditorStore } from '@marketplace/learning/course-editor/data-access';
import { STEPS } from '../lesson-editor-steps';

/** One idea for each lesson, short enough to finish. */
@Component({
  selector: 'learning-lesson-editor-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './lesson-editor-page.html',
})
export class LessonEditorPage {
  private readonly store = inject(CourseEditorStore);

  protected readonly flow = injectFormFlow(
    'learning/course-editor/lesson-editor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Lesson editor',
      description: 'One idea for each lesson, short enough to finish.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('lesson-editor', this.flow.answers()),
    );
  }
}

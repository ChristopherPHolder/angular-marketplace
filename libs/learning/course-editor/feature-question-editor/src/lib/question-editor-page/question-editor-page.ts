import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { CourseEditorStore } from '@marketplace/learning/course-editor/data-access';
import { STEPS } from '../question-editor-steps';

/** A question with answers, and why the right one is right. */
@Component({
  selector: 'learning-question-editor-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './question-editor-page.html',
})
export class QuestionEditorPage {
  private readonly store = inject(CourseEditorStore);

  protected readonly flow = injectFormFlow(
    'learning/course-editor/question-editor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Question editor',
      description: 'A question with answers, and why the right one is right.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('question-editor', this.flow.answers()),
    );
  }
}

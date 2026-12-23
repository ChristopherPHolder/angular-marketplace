import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ExamsStore } from '@marketplace/learning/exams/data-access';
import { STEPS } from '../exam-steps';

/** Ten minutes, no second try today. Read each question first. */
@Component({
  selector: 'learning-exam-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './exam-page.html',
})
export class ExamPage {
  private readonly store = inject(ExamsStore);

  protected readonly flow = injectFormFlow('learning/exams/exam', STEPS);

  constructor() {
    describePage(() => ({
      title: 'Exam',
      description:
        'Ten minutes, no second try today. Read each question first.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() => this.store.send('exam', this.flow.answers()));
  }
}

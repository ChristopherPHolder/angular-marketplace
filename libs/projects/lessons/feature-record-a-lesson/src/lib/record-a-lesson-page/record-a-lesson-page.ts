import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { LessonsStore } from '@marketplace/projects/lessons/data-access';
import { articleDraftFrom } from '../article-draft';
import { STEPS } from '../record-a-lesson-steps';

/** Write it while the memory is fresh. */
@Component({
  selector: 'projects-record-a-lesson-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './record-a-lesson-page.html',
})
export class RecordALessonPage {
  private readonly store = inject(LessonsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'projects/lessons/record-a-lesson',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Record a lesson',
      description: 'Write it while the memory is fresh.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = articleDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}

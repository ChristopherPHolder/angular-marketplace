import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { TasksStore } from '@marketplace/staff/tasks/data-access';
import { STEPS } from '../hand-out-a-task-steps';
import { taskDraftFrom } from '../task-draft';

/** Say what, for whom and by when. */
@Component({
  selector: 'staff-hand-out-a-task-page',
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
  templateUrl: './hand-out-a-task-page.html',
})
export class HandOutATaskPage {
  private readonly store = inject(TasksStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'staff/tasks/hand-out-a-task',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Hand out a task',
      description: 'Say what, for whom and by when.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = taskDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}

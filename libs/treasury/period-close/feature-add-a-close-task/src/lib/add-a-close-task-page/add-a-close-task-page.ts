import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { PeriodCloseStore } from '@marketplace/treasury/period-close/data-access';
import { STEPS } from '../add-a-close-task-steps';
import { taskDraftFrom } from '../task-draft';

/** Put a step on the month-end list. */
@Component({
  selector: 'treasury-add-a-close-task-page',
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
  templateUrl: './add-a-close-task-page.html',
})
export class AddACloseTaskPage {
  private readonly store = inject(PeriodCloseStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'treasury/period-close/add-a-close-task',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Add a close task',
      description: 'Put a step on the month-end list.',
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

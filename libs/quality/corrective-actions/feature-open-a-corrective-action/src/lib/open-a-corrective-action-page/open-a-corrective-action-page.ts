import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { CorrectiveActionsStore } from '@marketplace/quality/corrective-actions/data-access';
import { STEPS } from '../open-a-corrective-action-steps';
import { taskDraftFrom } from '../task-draft';

/** Name the cause and what will change. */
@Component({
  selector: 'quality-open-a-corrective-action-page',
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
  templateUrl: './open-a-corrective-action-page.html',
})
export class OpenACorrectiveActionPage {
  private readonly store = inject(CorrectiveActionsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'quality/corrective-actions/open-a-corrective-action',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Open a corrective action',
      description: 'Name the cause and what will change.',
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

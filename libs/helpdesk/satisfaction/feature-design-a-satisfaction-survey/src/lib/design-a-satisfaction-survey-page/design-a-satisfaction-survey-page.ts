import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { SatisfactionStore } from '@marketplace/helpdesk/satisfaction/data-access';
import { STEPS } from '../design-a-satisfaction-survey-steps';
import { formDraftFrom } from '../form-draft';

/** Ask a few short questions after a ticket is solved. */
@Component({
  selector: 'helpdesk-design-a-satisfaction-survey-page',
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
  templateUrl: './design-a-satisfaction-survey-page.html',
})
export class DesignASatisfactionSurveyPage {
  private readonly store = inject(SatisfactionStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'helpdesk/satisfaction/design-a-satisfaction-survey',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Design a satisfaction survey',
      description: 'Ask a few short questions after a ticket is solved.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = formDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}

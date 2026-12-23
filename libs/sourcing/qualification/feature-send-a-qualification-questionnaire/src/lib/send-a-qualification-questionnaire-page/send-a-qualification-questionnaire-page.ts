import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { QualificationStore } from '@marketplace/sourcing/qualification/data-access';
import { STEPS } from '../send-a-qualification-questionnaire-steps';

/** Collect what you need to know before trusting them. */
@Component({
  selector: 'sourcing-send-a-qualification-questionnaire-page',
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
  templateUrl: './send-a-qualification-questionnaire-page.html',
})
export class SendAQualificationQuestionnairePage {
  private readonly store = inject(QualificationStore);

  protected readonly flow = injectFormFlow(
    'sourcing/qualification/send-a-qualification-questionnaire',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Send a qualification questionnaire',
      description: 'Collect what you need to know before trusting them.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'send-a-qualification-questionnaire',
        this.flow.answers(),
      ),
    );
  }
}

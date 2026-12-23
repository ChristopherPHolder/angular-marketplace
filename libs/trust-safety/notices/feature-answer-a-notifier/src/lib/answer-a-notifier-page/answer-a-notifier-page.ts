import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { NoticesStore } from '@marketplace/trust-safety/notices/data-access';
import { STEPS } from '../answer-a-notifier-steps';

/** Explain what we decided and how to object. */
@Component({
  selector: 'trust-safety-answer-a-notifier-page',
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
  templateUrl: './answer-a-notifier-page.html',
})
export class AnswerANotifierPage {
  private readonly store = inject(NoticesStore);

  protected readonly flow = injectFormFlow(
    'trust-safety/notices/answer-a-notifier',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Answer a notifier',
      description: 'Explain what we decided and how to object.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('answer-a-notifier', this.flow.answers()),
    );
  }
}

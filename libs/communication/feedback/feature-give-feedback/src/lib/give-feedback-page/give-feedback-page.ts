import { Component, inject, input } from '@angular/core';
import { FeedbackStore } from '@marketplace/communication/feedback/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { STEPS } from '../give-feedback-steps';

/** What should we do better? */
@Component({
  selector: 'communication-give-feedback-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './give-feedback-page.html',
})
export class GiveFeedbackPage {
  private readonly store = inject(FeedbackStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'communication/feedback/give-feedback',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Give feedback',
      description: 'What should we do better?',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('give-feedback', this.flow.answers(), this.userId()),
    );
  }
}

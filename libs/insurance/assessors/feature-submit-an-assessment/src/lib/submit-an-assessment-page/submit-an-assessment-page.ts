import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AssessorsStore } from '@marketplace/insurance/assessors/data-access';
import { STEPS } from '../submit-an-assessment-steps';

/** What you saw and what it is worth. */
@Component({
  selector: 'insurance-submit-an-assessment-page',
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
  templateUrl: './submit-an-assessment-page.html',
})
export class SubmitAnAssessmentPage {
  private readonly store = inject(AssessorsStore);

  protected readonly flow = injectFormFlow(
    'insurance/assessors/submit-an-assessment',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Submit an assessment',
      description: 'What you saw and what it is worth.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('submit-an-assessment', this.flow.answers()),
    );
  }
}

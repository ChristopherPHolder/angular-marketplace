import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AssessorsStore } from '@marketplace/insurance/assessors/data-access';
import { STEPS } from '../assign-an-assessor-steps';

/** Send the right eyes to the damage. */
@Component({
  selector: 'insurance-assign-an-assessor-page',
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
  templateUrl: './assign-an-assessor-page.html',
})
export class AssignAnAssessorPage {
  private readonly store = inject(AssessorsStore);

  protected readonly flow = injectFormFlow(
    'insurance/assessors/assign-an-assessor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assign an assessor',
      description: 'Send the right eyes to the damage.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assign-an-assessor', this.flow.answers()),
    );
  }
}

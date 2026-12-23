import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LabTestsStore } from '@marketplace/quality/lab-tests/data-access';
import { STEPS } from '../request-a-lab-test-steps';

/** Send a sample for testing. */
@Component({
  selector: 'quality-request-a-lab-test-page',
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
  templateUrl: './request-a-lab-test-page.html',
})
export class RequestALabTestPage {
  private readonly store = inject(LabTestsStore);

  protected readonly flow = injectFormFlow(
    'quality/lab-tests/request-a-lab-test',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a lab test',
      description: 'Send a sample for testing.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-a-lab-test', this.flow.answers()),
    );
  }
}

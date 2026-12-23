import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LabTestsStore } from '@marketplace/quality/lab-tests/data-access';
import { STEPS } from '../upload-a-test-result-steps';

/** File the report the laboratory sent. */
@Component({
  selector: 'quality-upload-a-test-result-page',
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
  templateUrl: './upload-a-test-result-page.html',
})
export class UploadATestResultPage {
  private readonly store = inject(LabTestsStore);

  protected readonly flow = injectFormFlow(
    'quality/lab-tests/upload-a-test-result',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Upload a test result',
      description: 'File the report the laboratory sent.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('upload-a-test-result', this.flow.answers()),
    );
  }
}

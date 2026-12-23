import { Component, inject } from '@angular/core';
import { CostInputsStore } from '@marketplace/contract-pricing/cost-inputs/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../upload-a-cost-file-steps';

/** Bring new costs from a supplier list. */
@Component({
  selector: 'contract-pricing-upload-a-cost-file-page',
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
  templateUrl: './upload-a-cost-file-page.html',
})
export class UploadACostFilePage {
  private readonly store = inject(CostInputsStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/cost-inputs/upload-a-cost-file',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Upload a cost file',
      description: 'Bring new costs from a supplier list.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('upload-a-cost-file', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SpendAnalysisStore } from '@marketplace/sourcing/spend-analysis/data-access';
import { STEPS } from '../upload-spend-data-steps';

/** Bring invoice lines from your finance system. */
@Component({
  selector: 'sourcing-upload-spend-data-page',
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
  templateUrl: './upload-spend-data-page.html',
})
export class UploadSpendDataPage {
  private readonly store = inject(SpendAnalysisStore);

  protected readonly flow = injectFormFlow(
    'sourcing/spend-analysis/upload-spend-data',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Upload spend data',
      description: 'Bring invoice lines from your finance system.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('upload-spend-data', this.flow.answers()),
    );
  }
}

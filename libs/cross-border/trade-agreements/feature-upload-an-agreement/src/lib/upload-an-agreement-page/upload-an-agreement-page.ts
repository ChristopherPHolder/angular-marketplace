import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { TradeAgreementsStore } from '@marketplace/cross-border/trade-agreements/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../upload-an-agreement-steps';

/** Keep the text where people look. */
@Component({
  selector: 'cross-border-upload-an-agreement-page',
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
  templateUrl: './upload-an-agreement-page.html',
})
export class UploadAnAgreementPage {
  private readonly store = inject(TradeAgreementsStore);

  protected readonly flow = injectFormFlow(
    'cross-border/trade-agreements/upload-an-agreement',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Upload an agreement',
      description: 'Keep the text where people look.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('upload-an-agreement', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RateCardsStore } from '@marketplace/shipping-desk/rate-cards/data-access';
import { STEPS } from '../upload-a-rate-card-steps';

/** Bring in a new price list without typing it. */
@Component({
  selector: 'shipping-desk-upload-a-rate-card-page',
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
  templateUrl: './upload-a-rate-card-page.html',
})
export class UploadARateCardPage {
  private readonly store = inject(RateCardsStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/rate-cards/upload-a-rate-card',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Upload a rate card',
      description: 'Bring in a new price list without typing it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('upload-a-rate-card', this.flow.answers()),
    );
  }
}

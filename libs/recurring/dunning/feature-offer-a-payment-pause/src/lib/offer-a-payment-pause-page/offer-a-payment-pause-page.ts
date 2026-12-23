import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DunningStore } from '@marketplace/recurring/dunning/data-access';
import { STEPS } from '../offer-a-payment-pause-steps';

/** Keep a customer who cannot pay right now. */
@Component({
  selector: 'recurring-offer-a-payment-pause-page',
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
  templateUrl: './offer-a-payment-pause-page.html',
})
export class OfferAPaymentPausePage {
  private readonly store = inject(DunningStore);

  protected readonly flow = injectFormFlow(
    'recurring/dunning/offer-a-payment-pause',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Offer a payment pause',
      description: 'Keep a customer who cannot pay right now.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('offer-a-payment-pause', this.flow.answers()),
    );
  }
}

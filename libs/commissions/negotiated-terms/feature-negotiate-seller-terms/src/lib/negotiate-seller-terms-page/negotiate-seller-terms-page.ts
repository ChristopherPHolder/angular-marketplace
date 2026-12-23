import { Component, inject } from '@angular/core';
import { NegotiatedTermsStore } from '@marketplace/commissions/negotiated-terms/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../negotiate-seller-terms-steps';

/** Offer a rate that fits a seller's volume. */
@Component({
  selector: 'commissions-negotiate-seller-terms-page',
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
  templateUrl: './negotiate-seller-terms-page.html',
})
export class NegotiateSellerTermsPage {
  private readonly store = inject(NegotiatedTermsStore);

  protected readonly flow = injectFormFlow(
    'commissions/negotiated-terms/negotiate-seller-terms',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Negotiate seller terms',
      description: 'Offer a rate that fits a seller’s volume.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('negotiate-seller-terms', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { NegotiatedTermsStore } from '@marketplace/commissions/negotiated-terms/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../renew-seller-terms-steps';

/** Look at what the seller did before you extend. */
@Component({
  selector: 'commissions-renew-seller-terms-page',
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
  templateUrl: './renew-seller-terms-page.html',
})
export class RenewSellerTermsPage {
  private readonly store = inject(NegotiatedTermsStore);

  protected readonly flow = injectFormFlow(
    'commissions/negotiated-terms/renew-seller-terms',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Renew seller terms',
      description: 'Look at what the seller did before you extend.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('renew-seller-terms', this.flow.answers()),
    );
  }
}

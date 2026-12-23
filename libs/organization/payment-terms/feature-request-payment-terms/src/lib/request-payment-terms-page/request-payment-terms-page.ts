import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PaymentTermsStore } from '@marketplace/organization/payment-terms/data-access';
import { STEPS } from '../request-payment-terms-steps';

/** Pay later instead of at checkout. */
@Component({
  selector: 'organization-request-payment-terms-page',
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
  templateUrl: './request-payment-terms-page.html',
})
export class RequestPaymentTermsPage {
  private readonly store = inject(PaymentTermsStore);

  protected readonly flow = injectFormFlow(
    'organization/payment-terms/request-payment-terms',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request payment terms',
      description: 'Pay later instead of at checkout.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-payment-terms', this.flow.answers()),
    );
  }
}

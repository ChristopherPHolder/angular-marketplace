import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FraudPaymentsStore } from '@marketplace/treasury/fraud-payments/data-access';
import { STEPS } from '../review-a-payment-steps';

/** Decide whether a flagged payment is honest. */
@Component({
  selector: 'treasury-review-a-payment-page',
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
  templateUrl: './review-a-payment-page.html',
})
export class ReviewAPaymentPage {
  private readonly store = inject(FraudPaymentsStore);

  protected readonly flow = injectFormFlow(
    'treasury/fraud-payments/review-a-payment',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Review a payment',
      description: 'Decide whether a flagged payment is honest.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('review-a-payment', this.flow.answers()),
    );
  }
}

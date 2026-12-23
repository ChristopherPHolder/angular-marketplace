import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FraudPaymentsStore } from '@marketplace/treasury/fraud-payments/data-access';
import { STEPS } from '../write-a-payment-rule-steps';

/** Flag or block payments that match a pattern. */
@Component({
  selector: 'treasury-write-a-payment-rule-page',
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
  templateUrl: './write-a-payment-rule-page.html',
})
export class WriteAPaymentRulePage {
  private readonly store = inject(FraudPaymentsStore);

  protected readonly flow = injectFormFlow(
    'treasury/fraud-payments/write-a-payment-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write a payment rule',
      description: 'Flag or block payments that match a pattern.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('write-a-payment-rule', this.flow.answers()),
    );
  }
}

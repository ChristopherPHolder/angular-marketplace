import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PaymentApprovalsStore } from '@marketplace/treasury/payment-approvals/data-access';
import { STEPS } from '../reject-a-payment-steps';

/** Hold back a payment that looks wrong. */
@Component({
  selector: 'treasury-reject-a-payment-page',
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
  templateUrl: './reject-a-payment-page.html',
})
export class RejectAPaymentPage {
  private readonly store = inject(PaymentApprovalsStore);

  protected readonly flow = injectFormFlow(
    'treasury/payment-approvals/reject-a-payment',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reject a payment',
      description: 'Hold back a payment that looks wrong.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('reject-a-payment', this.flow.answers()),
    );
  }
}

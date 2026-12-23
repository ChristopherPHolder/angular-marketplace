import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PaymentApprovalsStore } from '@marketplace/treasury/payment-approvals/data-access';
import { STEPS } from '../create-a-payment-batch-steps';

/** Gather due payments and send them for release. */
@Component({
  selector: 'treasury-create-a-payment-batch-page',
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
  templateUrl: './create-a-payment-batch-page.html',
})
export class CreateAPaymentBatchPage {
  private readonly store = inject(PaymentApprovalsStore);

  protected readonly flow = injectFormFlow(
    'treasury/payment-approvals/create-a-payment-batch',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Create a payment batch',
      description: 'Gather due payments and send them for release.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('create-a-payment-batch', this.flow.answers()),
    );
  }
}

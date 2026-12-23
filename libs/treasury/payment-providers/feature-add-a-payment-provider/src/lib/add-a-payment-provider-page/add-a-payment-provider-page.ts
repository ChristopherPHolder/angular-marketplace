import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PaymentProvidersStore } from '@marketplace/treasury/payment-providers/data-access';
import { STEPS } from '../add-a-payment-provider-steps';

/** Bring a new way to pay. */
@Component({
  selector: 'treasury-add-a-payment-provider-page',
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
  templateUrl: './add-a-payment-provider-page.html',
})
export class AddAPaymentProviderPage {
  private readonly store = inject(PaymentProvidersStore);

  protected readonly flow = injectFormFlow(
    'treasury/payment-providers/add-a-payment-provider',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a payment provider',
      description: 'Bring a new way to pay.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-payment-provider', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LocalPaymentsStore } from '@marketplace/cross-border/local-payments/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../enable-a-payment-method-steps';

/** Offer what people there trust. */
@Component({
  selector: 'cross-border-enable-a-payment-method-page',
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
  templateUrl: './enable-a-payment-method-page.html',
})
export class EnableAPaymentMethodPage {
  private readonly store = inject(LocalPaymentsStore);

  protected readonly flow = injectFormFlow(
    'cross-border/local-payments/enable-a-payment-method',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Enable a payment method',
      description: 'Offer what people there trust.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('enable-a-payment-method', this.flow.answers()),
    );
  }
}

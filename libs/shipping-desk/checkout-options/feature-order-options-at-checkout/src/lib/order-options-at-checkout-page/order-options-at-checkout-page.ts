import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CheckoutOptionsStore } from '@marketplace/shipping-desk/checkout-options/data-access';
import { STEPS } from '../order-options-at-checkout-steps';

/** What comes first is chosen most. */
@Component({
  selector: 'shipping-desk-order-options-at-checkout-page',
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
  templateUrl: './order-options-at-checkout-page.html',
})
export class OrderOptionsAtCheckoutPage {
  private readonly store = inject(CheckoutOptionsStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/checkout-options/order-options-at-checkout',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Order options at checkout',
      description: 'What comes first is chosen most.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('order-options-at-checkout', this.flow.answers()),
    );
  }
}

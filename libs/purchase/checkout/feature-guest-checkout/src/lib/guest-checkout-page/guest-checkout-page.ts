import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';
import { STEPS } from '../guest-checkout-steps';

/** No account needed. We only use your e-mail address for this order. */
@Component({
  selector: 'purchase-guest-checkout-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './guest-checkout-page.html',
})
export class GuestCheckoutPage {
  private readonly store = inject(CheckoutStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'purchase/checkout/guest-checkout',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Guest checkout',
      description:
        'No account needed. We only use your e-mail address for this order.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('guest-checkout', this.flow.answers(), this.orderId()),
    );
  }
}

import { Component, inject, input } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { checkoutFor } from '@marketplace/core/selling/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';

/** Three short steps, and it is yours. */
@Component({
  selector: 'purchase-checkout-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './checkout-page.html',
})
export class CheckoutPage {
  private readonly store = inject(CheckoutStore);
  /** What the market asks, set up in its studio. */
  private readonly rules =
    inject(MarketStore).configuration().selling?.checkout ?? {};

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'purchase/checkout/checkout',
    checkoutFor(this.rules, { isGuest: false }),
  );

  constructor() {
    describePage(() => ({
      title: 'Checkout',
      description: 'Three short steps, and it is yours.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('checkout', this.flow.answers(), this.orderId()),
    );
  }
}

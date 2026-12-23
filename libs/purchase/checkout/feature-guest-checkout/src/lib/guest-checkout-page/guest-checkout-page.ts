import { Component, inject, input } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { checkoutFor } from '@marketplace/core/selling/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';

/** No account needed. We only use your e-mail address for this order. */
@Component({
  selector: 'purchase-guest-checkout-page',
  imports: [
    Button,
    EmptyState,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './guest-checkout-page.html',
})
export class GuestCheckoutPage {
  private readonly store = inject(CheckoutStore);
  /** What the market asks, set up in its studio. */
  protected readonly rules =
    inject(MarketStore).configuration().selling?.checkout ?? {};

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'purchase/checkout/guest-checkout',
    checkoutFor(this.rules, { isGuest: true }),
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

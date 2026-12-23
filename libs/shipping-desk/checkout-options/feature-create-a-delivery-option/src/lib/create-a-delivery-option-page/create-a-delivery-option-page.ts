import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CheckoutOptionsStore } from '@marketplace/shipping-desk/checkout-options/data-access';
import { STEPS } from '../create-a-delivery-option-steps';

/** A promise you can keep, at a price you can name. */
@Component({
  selector: 'shipping-desk-create-a-delivery-option-page',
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
  templateUrl: './create-a-delivery-option-page.html',
})
export class CreateADeliveryOptionPage {
  private readonly store = inject(CheckoutOptionsStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/checkout-options/create-a-delivery-option',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Create a delivery option',
      description: 'A promise you can keep, at a price you can name.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('create-a-delivery-option', this.flow.answers()),
    );
  }
}

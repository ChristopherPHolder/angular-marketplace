import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PickupDeskStore } from '@marketplace/stores/pickup-desk/data-access';
import { STEPS } from '../hand-over-an-order-steps';

/** Ask for the order number or the code from the message. */
@Component({
  selector: 'stores-hand-over-an-order-page',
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
  templateUrl: './hand-over-an-order-page.html',
})
export class HandOverAnOrderPage {
  private readonly store = inject(PickupDeskStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'stores/pickup-desk/hand-over-an-order',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Hand over an order',
      description: 'Ask for the order number or the code from the message.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'hand-over-an-order',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}

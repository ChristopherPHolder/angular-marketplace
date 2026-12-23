import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DropshipStore } from '@marketplace/fulfilment/dropship/data-access';
import { STEPS } from '../chase-a-shipment-steps';

/** Ask where it is before the customer does. */
@Component({
  selector: 'fulfilment-chase-a-shipment-page',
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
  templateUrl: './chase-a-shipment-page.html',
})
export class ChaseAShipmentPage {
  private readonly store = inject(DropshipStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/dropship/chase-a-shipment',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Chase a shipment',
      description: 'Ask where it is before the customer does.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('chase-a-shipment', this.flow.answers(), this.orderId()),
    );
  }
}

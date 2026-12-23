import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DropshipStore } from '@marketplace/fulfilment/dropship/data-access';
import { STEPS } from '../send-an-order-to-a-supplier-steps';

/** Pass an order on, with the day it must leave. */
@Component({
  selector: 'fulfilment-send-an-order-to-a-supplier-page',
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
  templateUrl: './send-an-order-to-a-supplier-page.html',
})
export class SendAnOrderToASupplierPage {
  private readonly store = inject(DropshipStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/dropship/send-an-order-to-a-supplier',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Send an order to a supplier',
      description: 'Pass an order on, with the day it must leave.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'send-an-order-to-a-supplier',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}

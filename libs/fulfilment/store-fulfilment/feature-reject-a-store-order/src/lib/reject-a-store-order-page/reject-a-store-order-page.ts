import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { StoreFulfilmentStore } from '@marketplace/fulfilment/store-fulfilment/data-access';
import { STEPS } from '../reject-a-store-order-steps';

/** Say quickly when the shelf is empty. */
@Component({
  selector: 'fulfilment-reject-a-store-order-page',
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
  templateUrl: './reject-a-store-order-page.html',
})
export class RejectAStoreOrderPage {
  private readonly store = inject(StoreFulfilmentStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/store-fulfilment/reject-a-store-order',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reject a store order',
      description: 'Say quickly when the shelf is empty.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'reject-a-store-order',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}

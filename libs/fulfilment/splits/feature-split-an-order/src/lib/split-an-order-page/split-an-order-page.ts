import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SplitsStore } from '@marketplace/fulfilment/splits/data-access';
import { STEPS } from '../split-an-order-steps';

/** When one place can’t send it all. */
@Component({
  selector: 'fulfilment-split-an-order-page',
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
  templateUrl: './split-an-order-page.html',
})
export class SplitAnOrderPage {
  private readonly store = inject(SplitsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/splits/split-an-order',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Split an order',
      description: 'When one place can’t send it all.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('split-an-order', this.flow.answers(), this.orderId()),
    );
  }
}

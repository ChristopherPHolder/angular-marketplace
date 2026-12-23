import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BlanketOrdersStore } from '@marketplace/procurement/blanket-orders/data-access';
import { STEPS } from '../call-off-a-quantity-steps';

/** Take a part of what was agreed. */
@Component({
  selector: 'procurement-call-off-a-quantity-page',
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
  templateUrl: './call-off-a-quantity-page.html',
})
export class CallOffAQuantityPage {
  private readonly store = inject(BlanketOrdersStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'procurement/blanket-orders/call-off-a-quantity',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Call off a quantity',
      description: 'Take a part of what was agreed.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'call-off-a-quantity',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}

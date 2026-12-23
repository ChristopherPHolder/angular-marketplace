import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BlanketOrdersStore } from '@marketplace/procurement/blanket-orders/data-access';
import { STEPS } from '../set-up-a-blanket-order-steps';

/** Agree the total once and take it in parts. */
@Component({
  selector: 'procurement-set-up-a-blanket-order-page',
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
  templateUrl: './set-up-a-blanket-order-page.html',
})
export class SetUpABlanketOrderPage {
  private readonly store = inject(BlanketOrdersStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'procurement/blanket-orders/set-up-a-blanket-order',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set up a blanket order',
      description: 'Agree the total once and take it in parts.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'set-up-a-blanket-order',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}

import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { OrderGridsStore } from '@marketplace/wholesale/order-grids/data-access';
import { STEPS } from '../build-an-order-grid-steps';

/** Say which variants go across and which go down. */
@Component({
  selector: 'wholesale-build-an-order-grid-page',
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
  templateUrl: './build-an-order-grid-page.html',
})
export class BuildAnOrderGridPage {
  private readonly store = inject(OrderGridsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'wholesale/order-grids/build-an-order-grid',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Build an order grid',
      description: 'Say which variants go across and which go down.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'build-an-order-grid',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}

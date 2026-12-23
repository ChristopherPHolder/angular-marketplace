import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { OrderGridsStore } from '@marketplace/wholesale/order-grids/data-access';
import { STEPS } from '../paste-an-order-steps';

/** Copy rows from your spreadsheet instead of typing them. */
@Component({
  selector: 'wholesale-paste-an-order-page',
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
  templateUrl: './paste-an-order-page.html',
})
export class PasteAnOrderPage {
  private readonly store = inject(OrderGridsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'wholesale/order-grids/paste-an-order',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Paste an order',
      description: 'Copy rows from your spreadsheet instead of typing them.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('paste-an-order', this.flow.answers(), this.orderId()),
    );
  }
}

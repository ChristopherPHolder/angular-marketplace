import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PurchaseOrdersStore } from '@marketplace/purchasing/purchase-orders/data-access';
import { STEPS } from '../order-goods-steps';

/** Choose the supplier first. Their minimum order applies. */
@Component({
  selector: 'purchasing-order-goods-page',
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
  templateUrl: './order-goods-page.html',
})
export class OrderGoodsPage {
  private readonly store = inject(PurchaseOrdersStore);

  protected readonly flow = injectFormFlow(
    'purchasing/purchase-orders/order-goods',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Order goods',
      description: 'Choose the supplier first. Their minimum order applies.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('order-goods', this.flow.answers()),
    );
  }
}

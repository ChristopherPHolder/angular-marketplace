import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { StockOrdersStore } from '@marketplace/wholesale/stock-orders/data-access';
import { STEPS } from '../upload-dealer-stock-steps';

/** Send your stock file, and we work out what you need. */
@Component({
  selector: 'wholesale-upload-dealer-stock-page',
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
  templateUrl: './upload-dealer-stock-page.html',
})
export class UploadDealerStockPage {
  private readonly store = inject(StockOrdersStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'wholesale/stock-orders/upload-dealer-stock',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Upload dealer stock',
      description: 'Send your stock file, and we work out what you need.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'upload-dealer-stock',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}

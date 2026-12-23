import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { GoodsReceiptStore } from '@marketplace/procurement/goods-receipt/data-access';
import { STEPS } from '../record-a-receipt-steps';

/** Count what came and note anything wrong. */
@Component({
  selector: 'procurement-record-a-receipt-page',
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
  templateUrl: './record-a-receipt-page.html',
})
export class RecordAReceiptPage {
  private readonly store = inject(GoodsReceiptStore);

  protected readonly flow = injectFormFlow(
    'procurement/goods-receipt/record-a-receipt',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record a receipt',
      description: 'Count what came and note anything wrong.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-a-receipt', this.flow.answers()),
    );
  }
}

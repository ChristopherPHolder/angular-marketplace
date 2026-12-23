import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { GoodsReceiptStore } from '@marketplace/procurement/goods-receipt/data-access';
import { STEPS } from '../report-a-short-delivery-steps';

/** Fewer arrived than you ordered? Say how many. */
@Component({
  selector: 'procurement-report-a-short-delivery-page',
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
  templateUrl: './report-a-short-delivery-page.html',
})
export class ReportAShortDeliveryPage {
  private readonly store = inject(GoodsReceiptStore);

  protected readonly flow = injectFormFlow(
    'procurement/goods-receipt/report-a-short-delivery',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Report a short delivery',
      description: 'Fewer arrived than you ordered? Say how many.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('report-a-short-delivery', this.flow.answers()),
    );
  }
}

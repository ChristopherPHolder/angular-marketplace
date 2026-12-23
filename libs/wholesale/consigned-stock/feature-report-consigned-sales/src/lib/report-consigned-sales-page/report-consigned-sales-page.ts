import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ConsignedStockStore } from '@marketplace/wholesale/consigned-stock/data-access';
import { STEPS } from '../report-consigned-sales-steps';

/** Tell us what left your shelves since the last report. */
@Component({
  selector: 'wholesale-report-consigned-sales-page',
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
  templateUrl: './report-consigned-sales-page.html',
})
export class ReportConsignedSalesPage {
  private readonly store = inject(ConsignedStockStore);

  protected readonly flow = injectFormFlow(
    'wholesale/consigned-stock/report-consigned-sales',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Report consigned sales',
      description: 'Tell us what left your shelves since the last report.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('report-consigned-sales', this.flow.answers()),
    );
  }
}

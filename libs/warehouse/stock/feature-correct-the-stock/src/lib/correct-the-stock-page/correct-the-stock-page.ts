import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { StockStore } from '@marketplace/warehouse/stock/data-access';
import { STEPS } from '../correct-the-stock-steps';

/** Only for what you have counted yourself. */
@Component({
  selector: 'warehouse-correct-the-stock-page',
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
  templateUrl: './correct-the-stock-page.html',
})
export class CorrectTheStockPage {
  private readonly store = inject(StockStore);

  protected readonly flow = injectFormFlow(
    'warehouse/stock/correct-the-stock',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Correct the stock',
      description: 'Only for what you have counted yourself.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('correct-the-stock', this.flow.answers()),
    );
  }
}

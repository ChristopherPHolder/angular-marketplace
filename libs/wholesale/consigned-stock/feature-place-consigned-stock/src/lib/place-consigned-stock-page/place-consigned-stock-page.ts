import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ConsignedStockStore } from '@marketplace/wholesale/consigned-stock/data-access';
import { STEPS } from '../place-consigned-stock-steps';

/** Lend goods to a dealer who pays when they sell. */
@Component({
  selector: 'wholesale-place-consigned-stock-page',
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
  templateUrl: './place-consigned-stock-page.html',
})
export class PlaceConsignedStockPage {
  private readonly store = inject(ConsignedStockStore);

  protected readonly flow = injectFormFlow(
    'wholesale/consigned-stock/place-consigned-stock',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Place consigned stock',
      description: 'Lend goods to a dealer who pays when they sell.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('place-consigned-stock', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AllocationsStore } from '@marketplace/wholesale/allocations/data-access';
import { STEPS } from '../allocate-scarce-stock-steps';

/** Split what is there before the orders take it all. */
@Component({
  selector: 'wholesale-allocate-scarce-stock-page',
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
  templateUrl: './allocate-scarce-stock-page.html',
})
export class AllocateScarceStockPage {
  private readonly store = inject(AllocationsStore);

  protected readonly flow = injectFormFlow(
    'wholesale/allocations/allocate-scarce-stock',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Allocate scarce stock',
      description: 'Split what is there before the orders take it all.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('allocate-scarce-stock', this.flow.answers()),
    );
  }
}

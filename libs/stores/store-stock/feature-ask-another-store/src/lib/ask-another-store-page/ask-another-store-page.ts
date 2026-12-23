import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { StoreStockStore } from '@marketplace/stores/store-stock/data-access';
import { STEPS } from '../ask-another-store-steps';

/** Say who it is for, so they know how urgent it is. */
@Component({
  selector: 'stores-ask-another-store-page',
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
  templateUrl: './ask-another-store-page.html',
})
export class AskAnotherStorePage {
  private readonly store = inject(StoreStockStore);

  protected readonly flow = injectFormFlow(
    'stores/store-stock/ask-another-store',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Ask another store',
      description: 'Say who it is for, so they know how urgent it is.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('ask-another-store', this.flow.answers()),
    );
  }
}

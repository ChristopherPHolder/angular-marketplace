import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ExpansionStore } from '@marketplace/seller-relations/expansion/data-access';
import { STEPS } from '../copy-listings-to-a-market-steps';

/** Save a seller from typing everything twice. */
@Component({
  selector: 'seller-relations-copy-listings-to-a-market-page',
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
  templateUrl: './copy-listings-to-a-market-page.html',
})
export class CopyListingsToAMarketPage {
  private readonly store = inject(ExpansionStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/expansion/copy-listings-to-a-market',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Copy listings to a market',
      description: 'Save a seller from typing everything twice.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('copy-listings-to-a-market', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { HomeStore } from '@marketplace/contract-pricing/home/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../copy-a-price-list-steps';

/** Start from a list that already works. */
@Component({
  selector: 'contract-pricing-copy-a-price-list-page',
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
  templateUrl: './copy-a-price-list-page.html',
})
export class CopyAPriceListPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/home/copy-a-price-list',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Copy a price list',
      description: 'Start from a list that already works.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('copy-a-price-list', this.flow.answers()),
    );
  }
}

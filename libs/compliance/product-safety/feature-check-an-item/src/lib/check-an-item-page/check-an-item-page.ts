import { Component, inject } from '@angular/core';
import { ProductSafetyStore } from '@marketplace/compliance/product-safety/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../check-an-item-steps';

/** Look for the certificate, try it, and say what you found. */
@Component({
  selector: 'compliance-check-an-item-page',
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
  templateUrl: './check-an-item-page.html',
})
export class CheckAnItemPage {
  private readonly store = inject(ProductSafetyStore);

  protected readonly flow = injectFormFlow(
    'compliance/product-safety/check-an-item',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Check an item',
      description: 'Look for the certificate, try it, and say what you found.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('check-an-item', this.flow.answers()),
    );
  }
}

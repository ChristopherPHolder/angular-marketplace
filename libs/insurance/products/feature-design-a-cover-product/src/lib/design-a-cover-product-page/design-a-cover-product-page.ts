import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ProductsStore } from '@marketplace/insurance/products/data-access';
import { STEPS } from '../design-a-cover-product-steps';

/** Cover one risk, and say it clearly. */
@Component({
  selector: 'insurance-design-a-cover-product-page',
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
  templateUrl: './design-a-cover-product-page.html',
})
export class DesignACoverProductPage {
  private readonly store = inject(ProductsStore);

  protected readonly flow = injectFormFlow(
    'insurance/products/design-a-cover-product',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Design a cover product',
      description: 'Cover one risk, and say it clearly.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('design-a-cover-product', this.flow.answers()),
    );
  }
}

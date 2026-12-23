import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { CommodityCodesStore } from '@marketplace/cross-border/commodity-codes/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../classify-a-product-steps';

/** Pick the code the border will accept. */
@Component({
  selector: 'cross-border-classify-a-product-page',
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
  templateUrl: './classify-a-product-page.html',
})
export class ClassifyAProductPage {
  private readonly store = inject(CommodityCodesStore);

  protected readonly flow = injectFormFlow(
    'cross-border/commodity-codes/classify-a-product',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Classify a product',
      description: 'Pick the code the border will accept.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('classify-a-product', this.flow.answers()),
    );
  }
}

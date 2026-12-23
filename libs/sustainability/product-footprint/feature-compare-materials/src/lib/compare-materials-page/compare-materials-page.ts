import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ProductFootprintStore } from '@marketplace/sustainability/product-footprint/data-access';
import { STEPS } from '../compare-materials-steps';

/** See what a change of material would mean. */
@Component({
  selector: 'sustainability-compare-materials-page',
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
  templateUrl: './compare-materials-page.html',
})
export class CompareMaterialsPage {
  private readonly store = inject(ProductFootprintStore);

  protected readonly flow = injectFormFlow(
    'sustainability/product-footprint/compare-materials',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Compare materials',
      description: 'See what a change of material would mean.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('compare-materials', this.flow.answers()),
    );
  }
}

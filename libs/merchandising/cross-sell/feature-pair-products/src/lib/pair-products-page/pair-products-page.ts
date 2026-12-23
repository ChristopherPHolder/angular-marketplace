import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CrossSellStore } from '@marketplace/merchandising/cross-sell/data-access';
import { STEPS } from '../pair-products-steps';

/** Suggest one thing to whoever looks at another. */
@Component({
  selector: 'merchandising-pair-products-page',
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
  templateUrl: './pair-products-page.html',
})
export class PairProductsPage {
  private readonly store = inject(CrossSellStore);

  protected readonly flow = injectFormFlow(
    'merchandising/cross-sell/pair-products',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Pair products',
      description: 'Suggest one thing to whoever looks at another.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('pair-products', this.flow.answers()),
    );
  }
}

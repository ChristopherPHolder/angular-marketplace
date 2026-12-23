import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ProductFootprintStore } from '@marketplace/sustainability/product-footprint/data-access';
import { STEPS } from '../declare-a-footprint-steps';

/** State the footprint of an item and how it was found. */
@Component({
  selector: 'sustainability-declare-a-footprint-page',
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
  templateUrl: './declare-a-footprint-page.html',
})
export class DeclareAFootprintPage {
  private readonly store = inject(ProductFootprintStore);

  protected readonly flow = injectFormFlow(
    'sustainability/product-footprint/declare-a-footprint',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Declare a footprint',
      description: 'State the footprint of an item and how it was found.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('declare-a-footprint', this.flow.answers()),
    );
  }
}

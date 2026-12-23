import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { NewProductsStore } from '@marketplace/planning/new-products/data-access';
import { STEPS } from '../forecast-a-new-product-steps';

/** Guess well, using something similar. */
@Component({
  selector: 'planning-forecast-a-new-product-page',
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
  templateUrl: './forecast-a-new-product-page.html',
})
export class ForecastANewProductPage {
  private readonly store = inject(NewProductsStore);

  protected readonly flow = injectFormFlow(
    'planning/new-products/forecast-a-new-product',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Forecast a new product',
      description: 'Guess well, using something similar.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('forecast-a-new-product', this.flow.answers()),
    );
  }
}

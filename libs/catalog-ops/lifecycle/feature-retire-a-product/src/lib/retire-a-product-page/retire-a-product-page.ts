import { Component, inject } from '@angular/core';
import { LifecycleStore } from '@marketplace/catalog-ops/lifecycle/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../retire-a-product-steps';

/** Take a product out of the range. */
@Component({
  selector: 'catalog-ops-retire-a-product-page',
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
  templateUrl: './retire-a-product-page.html',
})
export class RetireAProductPage {
  private readonly store = inject(LifecycleStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/lifecycle/retire-a-product',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Retire a product',
      description: 'Take a product out of the range.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('retire-a-product', this.flow.answers()),
    );
  }
}

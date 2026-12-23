import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ProductsStore } from '@marketplace/insurance/products/data-access';
import { STEPS } from '../set-exclusions-steps';

/** Say what is not covered, before it matters. */
@Component({
  selector: 'insurance-set-exclusions-page',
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
  templateUrl: './set-exclusions-page.html',
})
export class SetExclusionsPage {
  private readonly store = inject(ProductsStore);

  protected readonly flow = injectFormFlow(
    'insurance/products/set-exclusions',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set exclusions',
      description: 'Say what is not covered, before it matters.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-exclusions', this.flow.answers()),
    );
  }
}

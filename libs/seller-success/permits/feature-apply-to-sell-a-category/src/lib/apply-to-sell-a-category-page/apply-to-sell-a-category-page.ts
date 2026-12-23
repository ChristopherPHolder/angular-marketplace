import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PermitsStore } from '@marketplace/seller-success/permits/data-access';
import { STEPS } from '../apply-to-sell-a-category-steps';

/** Some goods need permission first. */
@Component({
  selector: 'seller-success-apply-to-sell-a-category-page',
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
  templateUrl: './apply-to-sell-a-category-page.html',
})
export class ApplyToSellACategoryPage {
  private readonly store = inject(PermitsStore);

  protected readonly flow = injectFormFlow(
    'seller-success/permits/apply-to-sell-a-category',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Apply to sell a category',
      description: 'Some goods need permission first.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('apply-to-sell-a-category', this.flow.answers()),
    );
  }
}

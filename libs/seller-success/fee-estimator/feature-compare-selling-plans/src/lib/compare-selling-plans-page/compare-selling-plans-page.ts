import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FeeEstimatorStore } from '@marketplace/seller-success/fee-estimator/data-access';
import { STEPS } from '../compare-selling-plans-steps';

/** Find the plan that costs you least. */
@Component({
  selector: 'seller-success-compare-selling-plans-page',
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
  templateUrl: './compare-selling-plans-page.html',
})
export class CompareSellingPlansPage {
  private readonly store = inject(FeeEstimatorStore);

  protected readonly flow = injectFormFlow(
    'seller-success/fee-estimator/compare-selling-plans',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Compare selling plans',
      description: 'Find the plan that costs you least.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('compare-selling-plans', this.flow.answers()),
    );
  }
}

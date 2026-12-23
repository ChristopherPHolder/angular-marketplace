import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FeeEstimatorStore } from '@marketplace/seller-success/fee-estimator/data-access';
import { STEPS } from '../estimate-my-fees-steps';

/** Put in a price and see what remains. */
@Component({
  selector: 'seller-success-estimate-my-fees-page',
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
  templateUrl: './estimate-my-fees-page.html',
})
export class EstimateMyFeesPage {
  private readonly store = inject(FeeEstimatorStore);

  protected readonly flow = injectFormFlow(
    'seller-success/fee-estimator/estimate-my-fees',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Estimate my fees',
      description: 'Put in a price and see what remains.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('estimate-my-fees', this.flow.answers()),
    );
  }
}

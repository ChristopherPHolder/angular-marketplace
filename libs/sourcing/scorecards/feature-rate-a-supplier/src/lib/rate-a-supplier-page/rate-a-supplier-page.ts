import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ScorecardsStore } from '@marketplace/sourcing/scorecards/data-access';
import { STEPS } from '../rate-a-supplier-steps';

/** Rate while the delivery is fresh in your memory. */
@Component({
  selector: 'sourcing-rate-a-supplier-page',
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
  templateUrl: './rate-a-supplier-page.html',
})
export class RateASupplierPage {
  private readonly store = inject(ScorecardsStore);

  protected readonly flow = injectFormFlow(
    'sourcing/scorecards/rate-a-supplier',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Rate a supplier',
      description: 'Rate while the delivery is fresh in your memory.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('rate-a-supplier', this.flow.answers()),
    );
  }
}

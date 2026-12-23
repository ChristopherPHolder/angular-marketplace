import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FraudScreeningStore } from '@marketplace/insurance/fraud-screening/data-access';
import { STEPS } from '../investigate-a-claim-steps';

/** Check the facts before anybody is accused. */
@Component({
  selector: 'insurance-investigate-a-claim-page',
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
  templateUrl: './investigate-a-claim-page.html',
})
export class InvestigateAClaimPage {
  private readonly store = inject(FraudScreeningStore);

  protected readonly flow = injectFormFlow(
    'insurance/fraud-screening/investigate-a-claim',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Investigate a claim',
      description: 'Check the facts before anybody is accused.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('investigate-a-claim', this.flow.answers()),
    );
  }
}

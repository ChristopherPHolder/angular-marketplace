import { Component, inject } from '@angular/core';
import { PayoutRunsStore } from '@marketplace/commissions/payout-runs/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../hold-a-payout-steps';

/** Stop a payment while something is unclear. */
@Component({
  selector: 'commissions-hold-a-payout-page',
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
  templateUrl: './hold-a-payout-page.html',
})
export class HoldAPayoutPage {
  private readonly store = inject(PayoutRunsStore);

  protected readonly flow = injectFormFlow(
    'commissions/payout-runs/hold-a-payout',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Hold a payout',
      description: 'Stop a payment while something is unclear.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('hold-a-payout', this.flow.answers()),
    );
  }
}

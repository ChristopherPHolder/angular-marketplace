import { Component, inject } from '@angular/core';
import { PayoutRunsStore } from '@marketplace/commissions/payout-runs/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../schedule-a-payout-run-steps';

/** Pay everybody who is due, in one go. */
@Component({
  selector: 'commissions-schedule-a-payout-run-page',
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
  templateUrl: './schedule-a-payout-run-page.html',
})
export class ScheduleAPayoutRunPage {
  private readonly store = inject(PayoutRunsStore);

  protected readonly flow = injectFormFlow(
    'commissions/payout-runs/schedule-a-payout-run',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Schedule a payout run',
      description: 'Pay everybody who is due, in one go.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('schedule-a-payout-run', this.flow.answers()),
    );
  }
}

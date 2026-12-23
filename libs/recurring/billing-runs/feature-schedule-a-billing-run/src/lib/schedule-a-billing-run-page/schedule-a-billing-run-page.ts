import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BillingRunsStore } from '@marketplace/recurring/billing-runs/data-access';
import { STEPS } from '../schedule-a-billing-run-steps';

/** Choose when and for whom invoices are made. */
@Component({
  selector: 'recurring-schedule-a-billing-run-page',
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
  templateUrl: './schedule-a-billing-run-page.html',
})
export class ScheduleABillingRunPage {
  private readonly store = inject(BillingRunsStore);

  protected readonly flow = injectFormFlow(
    'recurring/billing-runs/schedule-a-billing-run',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Schedule a billing run',
      description: 'Choose when and for whom invoices are made.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('schedule-a-billing-run', this.flow.answers()),
    );
  }
}

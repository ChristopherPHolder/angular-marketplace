import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BillingRunsStore } from '@marketplace/recurring/billing-runs/data-access';
import { STEPS } from '../rerun-failed-invoices-steps';

/** Retry the invoices that did not go through. */
@Component({
  selector: 'recurring-rerun-failed-invoices-page',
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
  templateUrl: './rerun-failed-invoices-page.html',
})
export class RerunFailedInvoicesPage {
  private readonly store = inject(BillingRunsStore);

  protected readonly flow = injectFormFlow(
    'recurring/billing-runs/rerun-failed-invoices',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Rerun failed invoices',
      description: 'Retry the invoices that did not go through.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('rerun-failed-invoices', this.flow.answers()),
    );
  }
}

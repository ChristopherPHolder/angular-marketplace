import { Component, inject } from '@angular/core';
import { SellerInvoicesStore } from '@marketplace/commissions/seller-invoices/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../issue-a-manual-invoice-steps';

/** For charges the monthly run doesn't know about. */
@Component({
  selector: 'commissions-issue-a-manual-invoice-page',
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
  templateUrl: './issue-a-manual-invoice-page.html',
})
export class IssueAManualInvoicePage {
  private readonly store = inject(SellerInvoicesStore);

  protected readonly flow = injectFormFlow(
    'commissions/seller-invoices/issue-a-manual-invoice',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Issue a manual invoice',
      description: 'For charges the monthly run doesn’t know about.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('issue-a-manual-invoice', this.flow.answers()),
    );
  }
}

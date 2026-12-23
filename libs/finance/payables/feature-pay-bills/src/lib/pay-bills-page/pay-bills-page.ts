import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PayablesStore } from '@marketplace/finance/payables/data-access';
import { STEPS } from '../pay-bills-steps';

/** Pick what to pay, from which account, and on which day. */
@Component({
  selector: 'finance-pay-bills-page',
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
  templateUrl: './pay-bills-page.html',
})
export class PayBillsPage {
  private readonly store = inject(PayablesStore);

  protected readonly flow = injectFormFlow('finance/payables/pay-bills', STEPS);

  constructor() {
    describePage(() => ({
      title: 'Pay bills',
      description: 'Pick what to pay, from which account, and on which day.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('pay-bills', this.flow.answers()),
    );
  }
}

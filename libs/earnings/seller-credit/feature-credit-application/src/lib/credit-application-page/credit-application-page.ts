import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { SellerCreditStore } from '@marketplace/earnings/seller-credit/data-access';
import { STEPS } from '../credit-application-steps';

/** You see the full price before you say yes. */
@Component({
  selector: 'earnings-credit-application-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './credit-application-page.html',
})
export class CreditApplicationPage {
  private readonly store = inject(SellerCreditStore);

  protected readonly flow = injectFormFlow(
    'earnings/seller-credit/credit-application',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Credit application',
      description: 'You see the full price before you say yes.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('credit-application', this.flow.answers()),
    );
  }
}

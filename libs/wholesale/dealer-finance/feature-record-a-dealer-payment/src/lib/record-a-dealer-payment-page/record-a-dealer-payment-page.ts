import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DealerFinanceStore } from '@marketplace/wholesale/dealer-finance/data-access';
import { STEPS } from '../record-a-dealer-payment-steps';

/** For money that came in outside the usual way. */
@Component({
  selector: 'wholesale-record-a-dealer-payment-page',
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
  templateUrl: './record-a-dealer-payment-page.html',
})
export class RecordADealerPaymentPage {
  private readonly store = inject(DealerFinanceStore);

  protected readonly flow = injectFormFlow(
    'wholesale/dealer-finance/record-a-dealer-payment',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record a dealer payment',
      description: 'For money that came in outside the usual way.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-a-dealer-payment', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BankMatchingStore } from '@marketplace/finance/bank-matching/data-access';
import { STEPS } from '../match-a-payment-steps';

/** Name the invoice a payment belongs to. */
@Component({
  selector: 'finance-match-a-payment-page',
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
  templateUrl: './match-a-payment-page.html',
})
export class MatchAPaymentPage {
  private readonly store = inject(BankMatchingStore);

  protected readonly flow = injectFormFlow(
    'finance/bank-matching/match-a-payment',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Match a payment',
      description: 'Name the invoice a payment belongs to.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('match-a-payment', this.flow.answers()),
    );
  }
}

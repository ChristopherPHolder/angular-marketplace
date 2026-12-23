import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ChargebacksStore } from '@marketplace/treasury/chargebacks/data-access';
import { STEPS } from '../answer-a-chargeback-steps';

/** Contest or accept, before the deadline. */
@Component({
  selector: 'treasury-answer-a-chargeback-page',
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
  templateUrl: './answer-a-chargeback-page.html',
})
export class AnswerAChargebackPage {
  private readonly store = inject(ChargebacksStore);

  protected readonly flow = injectFormFlow(
    'treasury/chargebacks/answer-a-chargeback',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Answer a chargeback',
      description: 'Contest or accept, before the deadline.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('answer-a-chargeback', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { GiftCardsStore } from '@marketplace/purchase/gift-cards/data-access';
import { STEPS } from '../redeem-a-gift-card-steps';

/** The code is on the back of the card, or in the e-mail. */
@Component({
  selector: 'purchase-redeem-a-gift-card-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './redeem-a-gift-card-page.html',
})
export class RedeemAGiftCardPage {
  private readonly store = inject(GiftCardsStore);

  protected readonly flow = injectFormFlow(
    'purchase/gift-cards/redeem-a-gift-card',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Redeem a gift card',
      description: 'The code is on the back of the card, or in the e-mail.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('redeem-a-gift-card', this.flow.answers()),
    );
  }
}

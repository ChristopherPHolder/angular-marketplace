import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { GiftCardsStore } from '@marketplace/purchase/gift-cards/data-access';
import { STEPS } from '../buy-a-gift-card-steps';

/** Arrives by e-mail within minutes, or on the day you choose. */
@Component({
  selector: 'purchase-buy-a-gift-card-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './buy-a-gift-card-page.html',
})
export class BuyAGiftCardPage {
  private readonly store = inject(GiftCardsStore);

  protected readonly flow = injectFormFlow(
    'purchase/gift-cards/buy-a-gift-card',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Buy a gift card',
      description:
        'Arrives by e-mail within minutes, or on the day you choose.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('buy-a-gift-card', this.flow.answers()),
    );
  }
}

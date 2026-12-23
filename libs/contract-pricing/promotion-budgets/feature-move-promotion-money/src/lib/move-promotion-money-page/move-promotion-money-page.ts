import { Component, inject } from '@angular/core';
import { PromotionBudgetsStore } from '@marketplace/contract-pricing/promotion-budgets/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../move-promotion-money-steps';

/** Shift money from a quiet campaign to a busy one. */
@Component({
  selector: 'contract-pricing-move-promotion-money-page',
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
  templateUrl: './move-promotion-money-page.html',
})
export class MovePromotionMoneyPage {
  private readonly store = inject(PromotionBudgetsStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/promotion-budgets/move-promotion-money',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Move promotion money',
      description: 'Shift money from a quiet campaign to a busy one.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('move-promotion-money', this.flow.answers()),
    );
  }
}

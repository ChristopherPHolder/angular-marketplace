import { Component, inject, signal } from '@angular/core';
import { PromotionBudgetsStore } from '@marketplace/contract-pricing/promotion-budgets/data-access';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { budgetDraftFrom } from '../budget-draft';
import { STEPS } from '../open-a-promotion-budget-steps';

/** Set money aside before the offers go out. */
@Component({
  selector: 'contract-pricing-open-a-promotion-budget-page',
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
  templateUrl: './open-a-promotion-budget-page.html',
})
export class OpenAPromotionBudgetPage {
  private readonly store = inject(PromotionBudgetsStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/promotion-budgets/open-a-promotion-budget',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Open a promotion budget',
      description: 'Set money aside before the offers go out.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = budgetDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
        currency: this.market.configuration().currency,
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}

import { Component, inject, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { OpenToBuyStore } from '@marketplace/planning/open-to-buy/data-access';
import { STEPS } from '../allocate-buying-budget-steps';
import { budgetDraftFrom } from '../budget-draft';

/** Give a category its share for the season. */
@Component({
  selector: 'planning-allocate-buying-budget-page',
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
  templateUrl: './allocate-buying-budget-page.html',
})
export class AllocateBuyingBudgetPage {
  private readonly store = inject(OpenToBuyStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  protected readonly flow = injectFormFlow(
    'planning/open-to-buy/allocate-buying-budget',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Allocate buying budget',
      description: 'Give a category its share for the season.',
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

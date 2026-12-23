import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { OpenToBuyStore } from '@marketplace/planning/open-to-buy/data-access';
import { STEPS } from '../move-budget-between-categories-steps';

/** Shift money to where demand has gone. */
@Component({
  selector: 'planning-move-budget-between-categories-page',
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
  templateUrl: './move-budget-between-categories-page.html',
})
export class MoveBudgetBetweenCategoriesPage {
  private readonly store = inject(OpenToBuyStore);

  protected readonly flow = injectFormFlow(
    'planning/open-to-buy/move-budget-between-categories',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Move budget between categories',
      description: 'Shift money to where demand has gone.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('move-budget-between-categories', this.flow.answers()),
    );
  }
}

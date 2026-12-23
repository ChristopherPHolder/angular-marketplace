import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CategoryPlansStore } from '@marketplace/sourcing/category-plans/data-access';
import { STEPS } from '../review-a-category-plan-steps';

/** Check whether the plan still holds. */
@Component({
  selector: 'sourcing-review-a-category-plan-page',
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
  templateUrl: './review-a-category-plan-page.html',
})
export class ReviewACategoryPlanPage {
  private readonly store = inject(CategoryPlansStore);

  protected readonly flow = injectFormFlow(
    'sourcing/category-plans/review-a-category-plan',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Review a category plan',
      description: 'Check whether the plan still holds.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('review-a-category-plan', this.flow.answers()),
    );
  }
}

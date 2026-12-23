import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CategoryPlansStore } from '@marketplace/sourcing/category-plans/data-access';
import { STEPS } from '../draft-a-category-plan-steps';

/** Set the direction for one kind of spend. */
@Component({
  selector: 'sourcing-draft-a-category-plan-page',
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
  templateUrl: './draft-a-category-plan-page.html',
})
export class DraftACategoryPlanPage {
  private readonly store = inject(CategoryPlansStore);

  protected readonly flow = injectFormFlow(
    'sourcing/category-plans/draft-a-category-plan',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Draft a category plan',
      description: 'Set the direction for one kind of spend.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('draft-a-category-plan', this.flow.answers()),
    );
  }
}

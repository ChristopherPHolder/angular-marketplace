import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccountReviewsStore } from '@marketplace/seller-relations/account-reviews/data-access';
import { STEPS } from '../plan-a-business-review-steps';

/** Pick a date and what to talk about. */
@Component({
  selector: 'seller-relations-plan-a-business-review-page',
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
  templateUrl: './plan-a-business-review-page.html',
})
export class PlanABusinessReviewPage {
  private readonly store = inject(AccountReviewsStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/account-reviews/plan-a-business-review',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Plan a business review',
      description: 'Pick a date and what to talk about.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('plan-a-business-review', this.flow.answers()),
    );
  }
}

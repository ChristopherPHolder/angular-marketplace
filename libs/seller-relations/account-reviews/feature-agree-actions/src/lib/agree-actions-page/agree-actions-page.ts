import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccountReviewsStore } from '@marketplace/seller-relations/account-reviews/data-access';
import { STEPS } from '../agree-actions-steps';

/** A review counts for what happens afterwards. */
@Component({
  selector: 'seller-relations-agree-actions-page',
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
  templateUrl: './agree-actions-page.html',
})
export class AgreeActionsPage {
  private readonly store = inject(AccountReviewsStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/account-reviews/agree-actions',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Agree actions',
      description: 'A review counts for what happens afterwards.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('agree-actions', this.flow.answers()),
    );
  }
}

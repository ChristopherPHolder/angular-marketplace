import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccessReviewsStore } from '@marketplace/identity/access-reviews/data-access';
import { STEPS } from '../revoke-in-a-review-steps';

/** Take away what nobody can justify. */
@Component({
  selector: 'identity-revoke-in-a-review-page',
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
  templateUrl: './revoke-in-a-review-page.html',
})
export class RevokeInAReviewPage {
  private readonly store = inject(AccessReviewsStore);

  protected readonly flow = injectFormFlow(
    'identity/access-reviews/revoke-in-a-review',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Revoke in a review',
      description: 'Take away what nobody can justify.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('revoke-in-a-review', this.flow.answers()),
    );
  }
}

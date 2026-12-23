import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccessReviewsStore } from '@marketplace/identity/access-reviews/data-access';
import { STEPS } from '../start-an-access-review-steps';

/** Ask owners to confirm or remove every right. */
@Component({
  selector: 'identity-start-an-access-review-page',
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
  templateUrl: './start-an-access-review-page.html',
})
export class StartAnAccessReviewPage {
  private readonly store = inject(AccessReviewsStore);

  protected readonly flow = injectFormFlow(
    'identity/access-reviews/start-an-access-review',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Start an access review',
      description: 'Ask owners to confirm or remove every right.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('start-an-access-review', this.flow.answers()),
    );
  }
}

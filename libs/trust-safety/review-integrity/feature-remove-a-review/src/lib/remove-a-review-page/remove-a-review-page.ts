import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ReviewIntegrityStore } from '@marketplace/trust-safety/review-integrity/data-access';
import { STEPS } from '../remove-a-review-steps';

/** Take down only what breaks the rules, not what hurts. */
@Component({
  selector: 'trust-safety-remove-a-review-page',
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
  templateUrl: './remove-a-review-page.html',
})
export class RemoveAReviewPage {
  private readonly store = inject(ReviewIntegrityStore);

  protected readonly flow = injectFormFlow(
    'trust-safety/review-integrity/remove-a-review',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Remove a review',
      description: 'Take down only what breaks the rules, not what hurts.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('remove-a-review', this.flow.answers()),
    );
  }
}

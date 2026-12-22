import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import { reviewDraftFrom } from '../review-draft';
import { STEPS } from '../write-a-review-steps';

/** Tell others what you would have liked to know. */
@Component({
  selector: 'listing-write-a-review-page',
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
  templateUrl: './write-a-review-page.html',
})
export class WriteAReviewPage {
  private readonly store = inject(ReviewsStore);
  private readonly session = inject(Session);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'listing/reviews/write-a-review',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write a review',
      description: 'Tell others what you would have liked to know.',
    }));
  }

  protected send(): Promise<boolean> {
    const draft = reviewDraftFrom(this.flow.answers(), {
      listingId: this.listingId() ?? '',
      personId: this.session.user()?.id ?? '',
    });
    return this.flow.send(() => this.store.write(draft));
  }
}

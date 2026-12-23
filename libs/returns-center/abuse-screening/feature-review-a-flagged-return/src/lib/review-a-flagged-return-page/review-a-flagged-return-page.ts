import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AbuseScreeningStore } from '@marketplace/returns-center/abuse-screening/data-access';
import { STEPS } from '../review-a-flagged-return-steps';

/** Look before you judge. */
@Component({
  selector: 'returns-center-review-a-flagged-return-page',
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
  templateUrl: './review-a-flagged-return-page.html',
})
export class ReviewAFlaggedReturnPage {
  private readonly store = inject(AbuseScreeningStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'returns-center/abuse-screening/review-a-flagged-return',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Review a flagged return',
      description: 'Look before you judge.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'review-a-flagged-return',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}

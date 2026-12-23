import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { GuidedBuyingStore } from '@marketplace/procurement/guided-buying/data-access';
import { STEPS } from '../suggest-a-guide-steps';

/** Which topic keeps coming up without a clear answer? */
@Component({
  selector: 'procurement-suggest-a-guide-page',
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
  templateUrl: './suggest-a-guide-page.html',
})
export class SuggestAGuidePage {
  private readonly store = inject(GuidedBuyingStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'procurement/guided-buying/suggest-a-guide',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Suggest a guide',
      description: 'Which topic keeps coming up without a clear answer?',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('suggest-a-guide', this.flow.answers(), this.listingId()),
    );
  }
}

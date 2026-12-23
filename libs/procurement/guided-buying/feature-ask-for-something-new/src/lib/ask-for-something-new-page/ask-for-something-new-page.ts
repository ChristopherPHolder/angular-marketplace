import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { GuidedBuyingStore } from '@marketplace/procurement/guided-buying/data-access';
import { STEPS } from '../ask-for-something-new-steps';

/** Nothing in the catalogs fits? Describe what you are after. */
@Component({
  selector: 'procurement-ask-for-something-new-page',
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
  templateUrl: './ask-for-something-new-page.html',
})
export class AskForSomethingNewPage {
  private readonly store = inject(GuidedBuyingStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'procurement/guided-buying/ask-for-something-new',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Ask for something new',
      description: 'Nothing in the catalogs fits? Describe what you are after.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'ask-for-something-new',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}

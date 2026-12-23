import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { GrowthAdvisorStore } from '@marketplace/seller-success/growth-advisor/data-access';
import { STEPS } from '../accept-a-suggestion-steps';

/** Turn a suggestion into a change. */
@Component({
  selector: 'seller-success-accept-a-suggestion-page',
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
  templateUrl: './accept-a-suggestion-page.html',
})
export class AcceptASuggestionPage {
  private readonly store = inject(GrowthAdvisorStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'seller-success/growth-advisor/accept-a-suggestion',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Accept a suggestion',
      description: 'Turn a suggestion into a change.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'accept-a-suggestion',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}

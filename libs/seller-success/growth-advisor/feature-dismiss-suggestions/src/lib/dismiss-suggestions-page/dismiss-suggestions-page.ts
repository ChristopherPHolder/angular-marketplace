import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { GrowthAdvisorStore } from '@marketplace/seller-success/growth-advisor/data-access';
import { STEPS } from '../dismiss-suggestions-steps';

/** Hide advice that does not fit your shop. */
@Component({
  selector: 'seller-success-dismiss-suggestions-page',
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
  templateUrl: './dismiss-suggestions-page.html',
})
export class DismissSuggestionsPage {
  private readonly store = inject(GrowthAdvisorStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'seller-success/growth-advisor/dismiss-suggestions',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Dismiss suggestions',
      description: 'Hide advice that does not fit your shop.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'dismiss-suggestions',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}

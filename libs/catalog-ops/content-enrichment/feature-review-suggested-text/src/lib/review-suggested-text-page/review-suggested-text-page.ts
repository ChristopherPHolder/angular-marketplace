import { Component, inject } from '@angular/core';
import { ContentEnrichmentStore } from '@marketplace/catalog-ops/content-enrichment/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../review-suggested-text-steps';

/** Check suggestions before buyers see them. */
@Component({
  selector: 'catalog-ops-review-suggested-text-page',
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
  templateUrl: './review-suggested-text-page.html',
})
export class ReviewSuggestedTextPage {
  private readonly store = inject(ContentEnrichmentStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/content-enrichment/review-suggested-text',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Review suggested text',
      description: 'Check suggestions before buyers see them.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('review-suggested-text', this.flow.answers()),
    );
  }
}

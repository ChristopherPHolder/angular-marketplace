import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RecommendationModelsStore } from '@marketplace/personalization/recommendation-models/data-access';
import { STEPS } from '../exclude-items-steps';

/** Some things shouldn't be pushed. */
@Component({
  selector: 'personalization-exclude-items-page',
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
  templateUrl: './exclude-items-page.html',
})
export class ExcludeItemsPage {
  private readonly store = inject(RecommendationModelsStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'personalization/recommendation-models/exclude-items',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Exclude items',
      description: 'Some things shouldn’t be pushed.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('exclude-items', this.flow.answers(), this.listingId()),
    );
  }
}

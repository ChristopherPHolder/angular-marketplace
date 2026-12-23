import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RankingRulesStore } from '@marketplace/merchandising/ranking-rules/data-access';
import { STEPS } from '../preview-a-ranking-steps';

/** Try a search as a shopper, with your rules applied. */
@Component({
  selector: 'merchandising-preview-a-ranking-page',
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
  templateUrl: './preview-a-ranking-page.html',
})
export class PreviewARankingPage {
  private readonly store = inject(RankingRulesStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'merchandising/ranking-rules/preview-a-ranking',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Preview a ranking',
      description: 'Try a search as a shopper, with your rules applied.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'preview-a-ranking',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}

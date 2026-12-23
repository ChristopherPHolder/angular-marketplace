import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { CommodityCodesStore } from '@marketplace/cross-border/commodity-codes/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../review-a-suggestion-steps';

/** The machine proposes, a person decides. */
@Component({
  selector: 'cross-border-review-a-suggestion-page',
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
  templateUrl: './review-a-suggestion-page.html',
})
export class ReviewASuggestionPage {
  private readonly store = inject(CommodityCodesStore);

  protected readonly flow = injectFormFlow(
    'cross-border/commodity-codes/review-a-suggestion',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Review a suggestion',
      description: 'The machine proposes, a person decides.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('review-a-suggestion', this.flow.answers()),
    );
  }
}

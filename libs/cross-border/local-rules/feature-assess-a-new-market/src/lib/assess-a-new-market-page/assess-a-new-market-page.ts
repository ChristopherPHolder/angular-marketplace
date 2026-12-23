import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LocalRulesStore } from '@marketplace/cross-border/local-rules/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../assess-a-new-market-steps';

/** Find the surprises before the first order. */
@Component({
  selector: 'cross-border-assess-a-new-market-page',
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
  templateUrl: './assess-a-new-market-page.html',
})
export class AssessANewMarketPage {
  private readonly store = inject(LocalRulesStore);

  protected readonly flow = injectFormFlow(
    'cross-border/local-rules/assess-a-new-market',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assess a new market',
      description: 'Find the surprises before the first order.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assess-a-new-market', this.flow.answers()),
    );
  }
}

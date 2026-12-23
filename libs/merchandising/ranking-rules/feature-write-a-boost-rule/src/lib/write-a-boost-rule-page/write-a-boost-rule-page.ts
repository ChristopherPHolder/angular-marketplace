import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RankingRulesStore } from '@marketplace/merchandising/ranking-rules/data-access';
import { STEPS } from '../write-a-boost-rule-steps';

/** Lift what deserves it, and say how much. */
@Component({
  selector: 'merchandising-write-a-boost-rule-page',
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
  templateUrl: './write-a-boost-rule-page.html',
})
export class WriteABoostRulePage {
  private readonly store = inject(RankingRulesStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'merchandising/ranking-rules/write-a-boost-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write a boost rule',
      description: 'Lift what deserves it, and say how much.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'write-a-boost-rule',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}

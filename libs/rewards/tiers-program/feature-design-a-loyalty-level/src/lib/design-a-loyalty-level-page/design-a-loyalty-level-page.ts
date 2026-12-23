import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TiersProgramStore } from '@marketplace/rewards/tiers-program/data-access';
import { STEPS } from '../design-a-loyalty-level-steps';

/** Give members a next step worth reaching. */
@Component({
  selector: 'rewards-design-a-loyalty-level-page',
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
  templateUrl: './design-a-loyalty-level-page.html',
})
export class DesignALoyaltyLevelPage {
  private readonly store = inject(TiersProgramStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'rewards/tiers-program/design-a-loyalty-level',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Design a loyalty level',
      description: 'Give members a next step worth reaching.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'design-a-loyalty-level',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}

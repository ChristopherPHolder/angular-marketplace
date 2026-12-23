import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TiersProgramStore } from '@marketplace/rewards/tiers-program/data-access';
import { STEPS } from '../grant-a-level-steps';

/** Lift somebody for a time, as a thank you. */
@Component({
  selector: 'rewards-grant-a-level-page',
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
  templateUrl: './grant-a-level-page.html',
})
export class GrantALevelPage {
  private readonly store = inject(TiersProgramStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'rewards/tiers-program/grant-a-level',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Grant a level',
      description: 'Lift somebody for a time, as a thank you.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('grant-a-level', this.flow.answers(), this.userId()),
    );
  }
}

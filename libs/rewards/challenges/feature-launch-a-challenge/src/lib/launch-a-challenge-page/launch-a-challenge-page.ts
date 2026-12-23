import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ChallengesStore } from '@marketplace/rewards/challenges/data-access';
import { STEPS } from '../launch-a-challenge-steps';

/** Give members a reason to come back this month. */
@Component({
  selector: 'rewards-launch-a-challenge-page',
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
  templateUrl: './launch-a-challenge-page.html',
})
export class LaunchAChallengePage {
  private readonly store = inject(ChallengesStore);

  protected readonly flow = injectFormFlow(
    'rewards/challenges/launch-a-challenge',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Launch a challenge',
      description: 'Give members a reason to come back this month.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('launch-a-challenge', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ChallengesStore } from '@marketplace/rewards/challenges/data-access';
import { STEPS } from '../award-a-badge-steps';

/** Recognise a member outside any challenge. */
@Component({
  selector: 'rewards-award-a-badge-page',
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
  templateUrl: './award-a-badge-page.html',
})
export class AwardABadgePage {
  private readonly store = inject(ChallengesStore);

  protected readonly flow = injectFormFlow(
    'rewards/challenges/award-a-badge',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Award a badge',
      description: 'Recognise a member outside any challenge.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('award-a-badge', this.flow.answers()),
    );
  }
}

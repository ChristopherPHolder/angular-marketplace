import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SatisfactionStore } from '@marketplace/helpdesk/satisfaction/data-access';
import { STEPS } from '../follow-up-a-bad-score-steps';

/** Call or write when somebody left unhappy. */
@Component({
  selector: 'helpdesk-follow-up-a-bad-score-page',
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
  templateUrl: './follow-up-a-bad-score-page.html',
})
export class FollowUpABadScorePage {
  private readonly store = inject(SatisfactionStore);

  protected readonly flow = injectFormFlow(
    'helpdesk/satisfaction/follow-up-a-bad-score',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Follow up a bad score',
      description: 'Call or write when somebody left unhappy.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('follow-up-a-bad-score', this.flow.answers()),
    );
  }
}

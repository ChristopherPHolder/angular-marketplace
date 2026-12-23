import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RequestsForInformationStore } from '@marketplace/sourcing/requests-for-information/data-access';
import { STEPS } from '../score-the-answers-steps';

/** Rate one supplier's answers against what you need. */
@Component({
  selector: 'sourcing-score-the-answers-page',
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
  templateUrl: './score-the-answers-page.html',
})
export class ScoreTheAnswersPage {
  private readonly store = inject(RequestsForInformationStore);

  protected readonly flow = injectFormFlow(
    'sourcing/requests-for-information/score-the-answers',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Score the answers',
      description: 'Rate one supplier’s answers against what you need.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('score-the-answers', this.flow.answers()),
    );
  }
}

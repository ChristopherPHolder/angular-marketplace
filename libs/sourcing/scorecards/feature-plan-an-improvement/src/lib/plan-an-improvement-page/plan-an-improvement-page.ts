import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ScorecardsStore } from '@marketplace/sourcing/scorecards/data-access';
import { STEPS } from '../plan-an-improvement-steps';

/** Turn a weak score into dates and actions. */
@Component({
  selector: 'sourcing-plan-an-improvement-page',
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
  templateUrl: './plan-an-improvement-page.html',
})
export class PlanAnImprovementPage {
  private readonly store = inject(ScorecardsStore);

  protected readonly flow = injectFormFlow(
    'sourcing/scorecards/plan-an-improvement',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Plan an improvement',
      description: 'Turn a weak score into dates and actions.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('plan-an-improvement', this.flow.answers()),
    );
  }
}

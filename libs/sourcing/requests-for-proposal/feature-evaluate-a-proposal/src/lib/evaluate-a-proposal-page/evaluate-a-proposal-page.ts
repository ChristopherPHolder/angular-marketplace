import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RequestsForProposalStore } from '@marketplace/sourcing/requests-for-proposal/data-access';
import { STEPS } from '../evaluate-a-proposal-steps';

/** Score one proposal on its own merits before comparing. */
@Component({
  selector: 'sourcing-evaluate-a-proposal-page',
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
  templateUrl: './evaluate-a-proposal-page.html',
})
export class EvaluateAProposalPage {
  private readonly store = inject(RequestsForProposalStore);

  protected readonly flow = injectFormFlow(
    'sourcing/requests-for-proposal/evaluate-a-proposal',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Evaluate a proposal',
      description: 'Score one proposal on its own merits before comparing.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('evaluate-a-proposal', this.flow.answers()),
    );
  }
}

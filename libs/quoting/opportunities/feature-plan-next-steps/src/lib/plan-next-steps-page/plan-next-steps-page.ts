import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { OpportunitiesStore } from '@marketplace/quoting/opportunities/data-access';
import { STEPS } from '../plan-next-steps-steps';

/** Decide what happens next and when. */
@Component({
  selector: 'quoting-plan-next-steps-page',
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
  templateUrl: './plan-next-steps-page.html',
})
export class PlanNextStepsPage {
  private readonly store = inject(OpportunitiesStore);

  protected readonly flow = injectFormFlow(
    'quoting/opportunities/plan-next-steps',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Plan next steps',
      description: 'Decide what happens next and when.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('plan-next-steps', this.flow.answers()),
    );
  }
}

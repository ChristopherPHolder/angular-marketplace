import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { IncentivesStore } from '@marketplace/quoting/incentives/data-access';
import { STEPS } from '../create-an-incentive-plan-steps';

/** Say which results are rewarded. */
@Component({
  selector: 'quoting-create-an-incentive-plan-page',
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
  templateUrl: './create-an-incentive-plan-page.html',
})
export class CreateAnIncentivePlanPage {
  private readonly store = inject(IncentivesStore);

  protected readonly flow = injectFormFlow(
    'quoting/incentives/create-an-incentive-plan',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Create an incentive plan',
      description: 'Say which results are rewarded.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('create-an-incentive-plan', this.flow.answers()),
    );
  }
}

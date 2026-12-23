import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { IncentivesStore } from '@marketplace/quoting/incentives/data-access';
import { STEPS } from '../dispute-an-incentive-steps';

/** Something looks wrong? Say what. */
@Component({
  selector: 'quoting-dispute-an-incentive-page',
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
  templateUrl: './dispute-an-incentive-page.html',
})
export class DisputeAnIncentivePage {
  private readonly store = inject(IncentivesStore);

  protected readonly flow = injectFormFlow(
    'quoting/incentives/dispute-an-incentive',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Dispute an incentive',
      description: 'Something looks wrong? Say what.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('dispute-an-incentive', this.flow.answers()),
    );
  }
}

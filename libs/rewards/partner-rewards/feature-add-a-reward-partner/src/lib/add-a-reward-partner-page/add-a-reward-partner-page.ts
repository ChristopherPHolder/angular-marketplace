import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PartnerRewardsStore } from '@marketplace/rewards/partner-rewards/data-access';
import { STEPS } from '../add-a-reward-partner-steps';

/** Invite a firm whose customers match ours. */
@Component({
  selector: 'rewards-add-a-reward-partner-page',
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
  templateUrl: './add-a-reward-partner-page.html',
})
export class AddARewardPartnerPage {
  private readonly store = inject(PartnerRewardsStore);

  protected readonly flow = injectFormFlow(
    'rewards/partner-rewards/add-a-reward-partner',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a reward partner',
      description: 'Invite a firm whose customers match ours.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-reward-partner', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PartnerRewardsStore } from '@marketplace/rewards/partner-rewards/data-access';
import { STEPS } from '../settle-with-a-partner-steps';

/** Square what each side owes for a period. */
@Component({
  selector: 'rewards-settle-with-a-partner-page',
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
  templateUrl: './settle-with-a-partner-page.html',
})
export class SettleWithAPartnerPage {
  private readonly store = inject(PartnerRewardsStore);

  protected readonly flow = injectFormFlow(
    'rewards/partner-rewards/settle-with-a-partner',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Settle with a partner',
      description: 'Square what each side owes for a period.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('settle-with-a-partner', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CatalogOfRewardsStore } from '@marketplace/rewards/catalog-of-rewards/data-access';
import { STEPS } from '../add-a-reward-steps';

/** Put something new within reach of members. */
@Component({
  selector: 'rewards-add-a-reward-page',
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
  templateUrl: './add-a-reward-page.html',
})
export class AddARewardPage {
  private readonly store = inject(CatalogOfRewardsStore);

  protected readonly flow = injectFormFlow(
    'rewards/catalog-of-rewards/add-a-reward',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a reward',
      description: 'Put something new within reach of members.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-reward', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CatalogOfRewardsStore } from '@marketplace/rewards/catalog-of-rewards/data-access';
import { STEPS } from '../restock-a-reward-steps';

/** Fill up a reward that ran out. */
@Component({
  selector: 'rewards-restock-a-reward-page',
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
  templateUrl: './restock-a-reward-page.html',
})
export class RestockARewardPage {
  private readonly store = inject(CatalogOfRewardsStore);

  protected readonly flow = injectFormFlow(
    'rewards/catalog-of-rewards/restock-a-reward',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Restock a reward',
      description: 'Fill up a reward that ran out.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('restock-a-reward', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { IncentiveOffersStore } from '@marketplace/commissions/incentive-offers/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../target-new-sellers-steps';

/** Welcome newcomers with a lighter first month. */
@Component({
  selector: 'commissions-target-new-sellers-page',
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
  templateUrl: './target-new-sellers-page.html',
})
export class TargetNewSellersPage {
  private readonly store = inject(IncentiveOffersStore);

  protected readonly flow = injectFormFlow(
    'commissions/incentive-offers/target-new-sellers',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Target new sellers',
      description: 'Welcome newcomers with a lighter first month.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('target-new-sellers', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { IncentiveOffersStore } from '@marketplace/commissions/incentive-offers/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../grant-a-fee-waiver-steps';

/** Give a seller a period without fees. */
@Component({
  selector: 'commissions-grant-a-fee-waiver-page',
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
  templateUrl: './grant-a-fee-waiver-page.html',
})
export class GrantAFeeWaiverPage {
  private readonly store = inject(IncentiveOffersStore);

  protected readonly flow = injectFormFlow(
    'commissions/incentive-offers/grant-a-fee-waiver',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Grant a fee waiver',
      description: 'Give a seller a period without fees.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('grant-a-fee-waiver', this.flow.answers()),
    );
  }
}

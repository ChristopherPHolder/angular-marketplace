import { Component, inject } from '@angular/core';
import { SellerPlansStore } from '@marketplace/commissions/seller-plans/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../move-sellers-to-a-plan-steps';

/** Change plans for a group, with fair notice. */
@Component({
  selector: 'commissions-move-sellers-to-a-plan-page',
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
  templateUrl: './move-sellers-to-a-plan-page.html',
})
export class MoveSellersToAPlanPage {
  private readonly store = inject(SellerPlansStore);

  protected readonly flow = injectFormFlow(
    'commissions/seller-plans/move-sellers-to-a-plan',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Move sellers to a plan',
      description: 'Change plans for a group, with fair notice.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('move-sellers-to-a-plan', this.flow.answers()),
    );
  }
}

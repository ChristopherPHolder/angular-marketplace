import { Component, inject } from '@angular/core';
import { HomeStore } from '@marketplace/commissions/home/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../adjust-a-commission-steps';

/** Fix one amount without touching the rule. */
@Component({
  selector: 'commissions-adjust-a-commission-page',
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
  templateUrl: './adjust-a-commission-page.html',
})
export class AdjustACommissionPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'commissions/home/adjust-a-commission',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Adjust a commission',
      description: 'Fix one amount without touching the rule.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('adjust-a-commission', this.flow.answers()),
    );
  }
}

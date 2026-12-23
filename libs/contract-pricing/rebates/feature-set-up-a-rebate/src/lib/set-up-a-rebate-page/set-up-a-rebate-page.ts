import { Component, inject } from '@angular/core';
import { RebatesStore } from '@marketplace/contract-pricing/rebates/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../set-up-a-rebate-steps';

/** Reward a yearly volume with money back. */
@Component({
  selector: 'contract-pricing-set-up-a-rebate-page',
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
  templateUrl: './set-up-a-rebate-page.html',
})
export class SetUpARebatePage {
  private readonly store = inject(RebatesStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/rebates/set-up-a-rebate',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set up a rebate',
      description: 'Reward a yearly volume with money back.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-up-a-rebate', this.flow.answers()),
    );
  }
}

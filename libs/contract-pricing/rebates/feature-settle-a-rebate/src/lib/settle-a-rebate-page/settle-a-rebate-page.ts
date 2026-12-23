import { Component, inject } from '@angular/core';
import { RebatesStore } from '@marketplace/contract-pricing/rebates/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../settle-a-rebate-steps';

/** Close a period and pay what was earned. */
@Component({
  selector: 'contract-pricing-settle-a-rebate-page',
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
  templateUrl: './settle-a-rebate-page.html',
})
export class SettleARebatePage {
  private readonly store = inject(RebatesStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/rebates/settle-a-rebate',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Settle a rebate',
      description: 'Close a period and pay what was earned.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('settle-a-rebate', this.flow.answers()),
    );
  }
}

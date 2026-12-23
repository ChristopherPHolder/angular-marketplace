import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MarketingSupportStore } from '@marketplace/wholesale/marketing-support/data-access';
import { STEPS } from '../claim-marketing-funds-steps';

/** Show what you ran, and we pay our share. */
@Component({
  selector: 'wholesale-claim-marketing-funds-page',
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
  templateUrl: './claim-marketing-funds-page.html',
})
export class ClaimMarketingFundsPage {
  private readonly store = inject(MarketingSupportStore);

  protected readonly flow = injectFormFlow(
    'wholesale/marketing-support/claim-marketing-funds',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Claim marketing funds',
      description: 'Show what you ran, and we pay our share.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('claim-marketing-funds', this.flow.answers()),
    );
  }
}

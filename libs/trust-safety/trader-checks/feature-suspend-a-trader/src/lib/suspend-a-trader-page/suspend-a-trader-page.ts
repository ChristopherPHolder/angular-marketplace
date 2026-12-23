import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TraderChecksStore } from '@marketplace/trust-safety/trader-checks/data-access';
import { STEPS } from '../suspend-a-trader-steps';

/** Stop sales when required details stay missing. */
@Component({
  selector: 'trust-safety-suspend-a-trader-page',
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
  templateUrl: './suspend-a-trader-page.html',
})
export class SuspendATraderPage {
  private readonly store = inject(TraderChecksStore);

  protected readonly flow = injectFormFlow(
    'trust-safety/trader-checks/suspend-a-trader',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Suspend a trader',
      description: 'Stop sales when required details stay missing.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('suspend-a-trader', this.flow.answers()),
    );
  }
}

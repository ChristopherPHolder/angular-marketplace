import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { DutiesStore } from '@marketplace/cross-border/duties/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../simulate-a-landed-cost-steps';

/** Price, postage, duty and tax in one figure. */
@Component({
  selector: 'cross-border-simulate-a-landed-cost-page',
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
  templateUrl: './simulate-a-landed-cost-page.html',
})
export class SimulateALandedCostPage {
  private readonly store = inject(DutiesStore);

  protected readonly flow = injectFormFlow(
    'cross-border/duties/simulate-a-landed-cost',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Simulate a landed cost',
      description: 'Price, postage, duty and tax in one figure.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('simulate-a-landed-cost', this.flow.answers()),
    );
  }
}

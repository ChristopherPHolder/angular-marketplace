import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SourcingRulesStore } from '@marketplace/fulfilment/sourcing-rules/data-access';
import { STEPS } from '../simulate-sourcing-steps';

/** Try a rule on last month’s orders. */
@Component({
  selector: 'fulfilment-simulate-sourcing-page',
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
  templateUrl: './simulate-sourcing-page.html',
})
export class SimulateSourcingPage {
  private readonly store = inject(SourcingRulesStore);

  protected readonly flow = injectFormFlow(
    'fulfilment/sourcing-rules/simulate-sourcing',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Simulate sourcing',
      description: 'Try a rule on last month’s orders.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('simulate-sourcing', this.flow.answers()),
    );
  }
}

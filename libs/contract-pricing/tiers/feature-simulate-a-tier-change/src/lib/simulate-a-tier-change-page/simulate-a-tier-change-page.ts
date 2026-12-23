import { Component, inject } from '@angular/core';
import { TiersStore } from '@marketplace/contract-pricing/tiers/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../simulate-a-tier-change-steps';

/** Try new steps on last year's orders first. */
@Component({
  selector: 'contract-pricing-simulate-a-tier-change-page',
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
  templateUrl: './simulate-a-tier-change-page.html',
})
export class SimulateATierChangePage {
  private readonly store = inject(TiersStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/tiers/simulate-a-tier-change',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Simulate a tier change',
      description: 'Try new steps on last year’s orders first.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('simulate-a-tier-change', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { PriceFloorsStore } from '@marketplace/contract-pricing/price-floors/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../set-a-price-floor-steps';

/** Protect the margin with a hard lower limit. */
@Component({
  selector: 'contract-pricing-set-a-price-floor-page',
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
  templateUrl: './set-a-price-floor-page.html',
})
export class SetAPriceFloorPage {
  private readonly store = inject(PriceFloorsStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/price-floors/set-a-price-floor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set a price floor',
      description: 'Protect the margin with a hard lower limit.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-a-price-floor', this.flow.answers()),
    );
  }
}

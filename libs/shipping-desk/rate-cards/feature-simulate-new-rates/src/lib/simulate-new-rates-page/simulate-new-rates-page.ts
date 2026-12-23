import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RateCardsStore } from '@marketplace/shipping-desk/rate-cards/data-access';
import { STEPS } from '../simulate-new-rates-steps';

/** Know the bill before you sign. */
@Component({
  selector: 'shipping-desk-simulate-new-rates-page',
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
  templateUrl: './simulate-new-rates-page.html',
})
export class SimulateNewRatesPage {
  private readonly store = inject(RateCardsStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/rate-cards/simulate-new-rates',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Simulate new rates',
      description: 'Know the bill before you sign.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('simulate-new-rates', this.flow.answers()),
    );
  }
}

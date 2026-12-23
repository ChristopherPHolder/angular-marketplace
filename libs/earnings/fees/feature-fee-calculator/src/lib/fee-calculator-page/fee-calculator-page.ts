import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FeesStore } from '@marketplace/earnings/fees/data-access';
import { STEPS } from '../fee-calculator-steps';

/** Try a price, and see what is left. */
@Component({
  selector: 'earnings-fee-calculator-page',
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
  templateUrl: './fee-calculator-page.html',
})
export class FeeCalculatorPage {
  private readonly store = inject(FeesStore);

  protected readonly flow = injectFormFlow(
    'earnings/fees/fee-calculator',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Fee calculator',
      description: 'Try a price, and see what is left.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('fee-calculator', this.flow.answers()),
    );
  }
}

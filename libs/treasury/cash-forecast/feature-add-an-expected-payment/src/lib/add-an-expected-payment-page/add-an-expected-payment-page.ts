import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CashForecastStore } from '@marketplace/treasury/cash-forecast/data-access';
import { STEPS } from '../add-an-expected-payment-steps';

/** Note money you know will move. */
@Component({
  selector: 'treasury-add-an-expected-payment-page',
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
  templateUrl: './add-an-expected-payment-page.html',
})
export class AddAnExpectedPaymentPage {
  private readonly store = inject(CashForecastStore);

  protected readonly flow = injectFormFlow(
    'treasury/cash-forecast/add-an-expected-payment',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add an expected payment',
      description: 'Note money you know will move.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-an-expected-payment', this.flow.answers()),
    );
  }
}

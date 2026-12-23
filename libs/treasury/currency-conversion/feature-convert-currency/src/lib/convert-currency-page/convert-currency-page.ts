import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CurrencyConversionStore } from '@marketplace/treasury/currency-conversion/data-access';
import { STEPS } from '../convert-currency-steps';

/** Change money at the rate of the day. */
@Component({
  selector: 'treasury-convert-currency-page',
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
  templateUrl: './convert-currency-page.html',
})
export class ConvertCurrencyPage {
  private readonly store = inject(CurrencyConversionStore);

  protected readonly flow = injectFormFlow(
    'treasury/currency-conversion/convert-currency',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Convert currency',
      description: 'Change money at the rate of the day.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('convert-currency', this.flow.answers()),
    );
  }
}

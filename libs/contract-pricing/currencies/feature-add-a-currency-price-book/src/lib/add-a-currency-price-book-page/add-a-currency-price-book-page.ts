import { Component, inject } from '@angular/core';
import { CurrenciesStore } from '@marketplace/contract-pricing/currencies/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../add-a-currency-price-book-steps';

/** Sell in a new currency with its own book. */
@Component({
  selector: 'contract-pricing-add-a-currency-price-book-page',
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
  templateUrl: './add-a-currency-price-book-page.html',
})
export class AddACurrencyPriceBookPage {
  private readonly store = inject(CurrenciesStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/currencies/add-a-currency-price-book',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a currency price book',
      description: 'Sell in a new currency with its own book.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-currency-price-book', this.flow.answers()),
    );
  }
}

import { Component, inject } from '@angular/core';
import { CustomerPricesStore } from '@marketplace/contract-pricing/customer-prices/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../add-a-customer-price-steps';

/** Set a special price for one customer and product. */
@Component({
  selector: 'contract-pricing-add-a-customer-price-page',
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
  templateUrl: './add-a-customer-price-page.html',
})
export class AddACustomerPricePage {
  private readonly store = inject(CustomerPricesStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/customer-prices/add-a-customer-price',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a customer price',
      description: 'Set a special price for one customer and product.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-customer-price', this.flow.answers()),
    );
  }
}

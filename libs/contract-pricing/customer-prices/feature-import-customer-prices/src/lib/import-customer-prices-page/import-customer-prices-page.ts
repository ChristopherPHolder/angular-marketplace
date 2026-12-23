import { Component, inject } from '@angular/core';
import { CustomerPricesStore } from '@marketplace/contract-pricing/customer-prices/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../import-customer-prices-steps';

/** Load many prices from a spreadsheet. */
@Component({
  selector: 'contract-pricing-import-customer-prices-page',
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
  templateUrl: './import-customer-prices-page.html',
})
export class ImportCustomerPricesPage {
  private readonly store = inject(CustomerPricesStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/customer-prices/import-customer-prices',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Import customer prices',
      description: 'Load many prices from a spreadsheet.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('import-customer-prices', this.flow.answers()),
    );
  }
}

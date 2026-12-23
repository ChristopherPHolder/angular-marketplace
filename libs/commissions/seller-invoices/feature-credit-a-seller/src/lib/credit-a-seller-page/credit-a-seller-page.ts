import { Component, inject } from '@angular/core';
import { SellerInvoicesStore } from '@marketplace/commissions/seller-invoices/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../credit-a-seller-steps';

/** Correct an invoice the proper way, with a credit note. */
@Component({
  selector: 'commissions-credit-a-seller-page',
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
  templateUrl: './credit-a-seller-page.html',
})
export class CreditASellerPage {
  private readonly store = inject(SellerInvoicesStore);

  protected readonly flow = injectFormFlow(
    'commissions/seller-invoices/credit-a-seller',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Credit a seller',
      description: 'Correct an invoice the proper way, with a credit note.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('credit-a-seller', this.flow.answers()),
    );
  }
}

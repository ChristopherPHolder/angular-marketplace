import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SupplierPortalStore } from '@marketplace/sourcing/supplier-portal/data-access';
import { STEPS } from '../confirm-a-buyer-order-steps';

/** Accept the order, or say what you can change. */
@Component({
  selector: 'sourcing-confirm-a-buyer-order-page',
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
  templateUrl: './confirm-a-buyer-order-page.html',
})
export class ConfirmABuyerOrderPage {
  private readonly store = inject(SupplierPortalStore);

  protected readonly flow = injectFormFlow(
    'sourcing/supplier-portal/confirm-a-buyer-order',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Confirm a buyer order',
      description: 'Accept the order, or say what you can change.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('confirm-a-buyer-order', this.flow.answers()),
    );
  }
}

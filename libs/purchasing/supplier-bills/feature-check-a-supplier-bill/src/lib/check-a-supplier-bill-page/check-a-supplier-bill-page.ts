import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SupplierBillsStore } from '@marketplace/purchasing/supplier-bills/data-access';
import { STEPS } from '../check-a-supplier-bill-steps';

/** Compare it with the order and the delivery note. */
@Component({
  selector: 'purchasing-check-a-supplier-bill-page',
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
  templateUrl: './check-a-supplier-bill-page.html',
})
export class CheckASupplierBillPage {
  private readonly store = inject(SupplierBillsStore);

  protected readonly flow = injectFormFlow(
    'purchasing/supplier-bills/check-a-supplier-bill',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Check a supplier bill',
      description: 'Compare it with the order and the delivery note.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('check-a-supplier-bill', this.flow.answers()),
    );
  }
}

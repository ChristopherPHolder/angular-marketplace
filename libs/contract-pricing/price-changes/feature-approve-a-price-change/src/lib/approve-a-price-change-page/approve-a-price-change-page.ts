import { Component, inject } from '@angular/core';
import { PriceChangesStore } from '@marketplace/contract-pricing/price-changes/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../approve-a-price-change-steps';

/** Check the numbers before they reach customers. */
@Component({
  selector: 'contract-pricing-approve-a-price-change-page',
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
  templateUrl: './approve-a-price-change-page.html',
})
export class ApproveAPriceChangePage {
  private readonly store = inject(PriceChangesStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/price-changes/approve-a-price-change',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Approve a price change',
      description: 'Check the numbers before they reach customers.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('approve-a-price-change', this.flow.answers()),
    );
  }
}

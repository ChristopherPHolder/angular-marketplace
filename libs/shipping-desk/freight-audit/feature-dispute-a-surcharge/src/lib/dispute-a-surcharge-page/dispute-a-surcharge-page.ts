import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FreightAuditStore } from '@marketplace/shipping-desk/freight-audit/data-access';
import { STEPS } from '../dispute-a-surcharge-steps';

/** Pay what was agreed, question the rest. */
@Component({
  selector: 'shipping-desk-dispute-a-surcharge-page',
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
  templateUrl: './dispute-a-surcharge-page.html',
})
export class DisputeASurchargePage {
  private readonly store = inject(FreightAuditStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/freight-audit/dispute-a-surcharge',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Dispute a surcharge',
      description: 'Pay what was agreed, question the rest.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('dispute-a-surcharge', this.flow.answers()),
    );
  }
}

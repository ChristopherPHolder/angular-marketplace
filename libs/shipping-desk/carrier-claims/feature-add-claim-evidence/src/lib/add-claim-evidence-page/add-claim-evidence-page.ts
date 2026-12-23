import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CarrierClaimsStore } from '@marketplace/shipping-desk/carrier-claims/data-access';
import { STEPS } from '../add-claim-evidence-steps';

/** Pictures and receipts make the difference. */
@Component({
  selector: 'shipping-desk-add-claim-evidence-page',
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
  templateUrl: './add-claim-evidence-page.html',
})
export class AddClaimEvidencePage {
  private readonly store = inject(CarrierClaimsStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/carrier-claims/add-claim-evidence',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add claim evidence',
      description: 'Pictures and receipts make the difference.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-claim-evidence', this.flow.answers()),
    );
  }
}

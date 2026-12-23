import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CarrierClaimsStore } from '@marketplace/shipping-desk/carrier-claims/data-access';
import { STEPS } from '../file-a-carrier-claim-steps';

/** Claim before the deadline passes. */
@Component({
  selector: 'shipping-desk-file-a-carrier-claim-page',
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
  templateUrl: './file-a-carrier-claim-page.html',
})
export class FileACarrierClaimPage {
  private readonly store = inject(CarrierClaimsStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/carrier-claims/file-a-carrier-claim',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'File a carrier claim',
      description: 'Claim before the deadline passes.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('file-a-carrier-claim', this.flow.answers()),
    );
  }
}

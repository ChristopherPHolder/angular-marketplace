import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { VendorReturnsStore } from '@marketplace/returns-center/vendor-returns/data-access';
import { STEPS } from '../request-a-vendor-return-steps';

/** Claim for what they shouldn’t have sent. */
@Component({
  selector: 'returns-center-request-a-vendor-return-page',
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
  templateUrl: './request-a-vendor-return-page.html',
})
export class RequestAVendorReturnPage {
  private readonly store = inject(VendorReturnsStore);

  protected readonly flow = injectFormFlow(
    'returns-center/vendor-returns/request-a-vendor-return',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a vendor return',
      description: 'Claim for what they shouldn’t have sent.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-a-vendor-return', this.flow.answers()),
    );
  }
}

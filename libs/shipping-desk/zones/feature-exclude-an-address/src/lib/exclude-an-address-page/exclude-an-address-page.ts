import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ZonesStore } from '@marketplace/shipping-desk/zones/data-access';
import { STEPS } from '../exclude-an-address-steps';

/** For an island without a ferry or a road closed for months. */
@Component({
  selector: 'shipping-desk-exclude-an-address-page',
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
  templateUrl: './exclude-an-address-page.html',
})
export class ExcludeAnAddressPage {
  private readonly store = inject(ZonesStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/zones/exclude-an-address',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Exclude an address',
      description: 'For an island without a ferry or a road closed for months.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('exclude-an-address', this.flow.answers()),
    );
  }
}

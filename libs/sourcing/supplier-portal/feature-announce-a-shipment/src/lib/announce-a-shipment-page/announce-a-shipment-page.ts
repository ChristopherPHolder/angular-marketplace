import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SupplierPortalStore } from '@marketplace/sourcing/supplier-portal/data-access';
import { STEPS } from '../announce-a-shipment-steps';

/** Say what you sent and when it arrives. */
@Component({
  selector: 'sourcing-announce-a-shipment-page',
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
  templateUrl: './announce-a-shipment-page.html',
})
export class AnnounceAShipmentPage {
  private readonly store = inject(SupplierPortalStore);

  protected readonly flow = injectFormFlow(
    'sourcing/supplier-portal/announce-a-shipment',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Announce a shipment',
      description: 'Say what you sent and when it arrives.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('announce-a-shipment', this.flow.answers()),
    );
  }
}

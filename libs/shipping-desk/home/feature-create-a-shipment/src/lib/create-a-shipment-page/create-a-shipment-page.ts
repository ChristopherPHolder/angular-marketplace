import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/shipping-desk/home/data-access';
import { STEPS } from '../create-a-shipment-steps';

/** One parcel, one label. */
@Component({
  selector: 'shipping-desk-create-a-shipment-page',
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
  templateUrl: './create-a-shipment-page.html',
})
export class CreateAShipmentPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/home/create-a-shipment',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Create a shipment',
      description: 'One parcel, one label.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('create-a-shipment', this.flow.answers()),
    );
  }
}

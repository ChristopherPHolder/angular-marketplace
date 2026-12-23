import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ReceivingStore } from '@marketplace/warehouse/receiving/data-access';
import { STEPS } from '../receive-a-delivery-steps';

/** Count what arrived before you sign for it. */
@Component({
  selector: 'warehouse-receive-a-delivery-page',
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
  templateUrl: './receive-a-delivery-page.html',
})
export class ReceiveADeliveryPage {
  private readonly store = inject(ReceivingStore);

  protected readonly flow = injectFormFlow(
    'warehouse/receiving/receive-a-delivery',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Receive a delivery',
      description: 'Count what arrived before you sign for it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('receive-a-delivery', this.flow.answers()),
    );
  }
}

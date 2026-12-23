import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SlotsStore } from '@marketplace/merchandising/slots/data-access';
import { STEPS } from '../price-a-slot-steps';

/** Say what a place costs per day. */
@Component({
  selector: 'merchandising-price-a-slot-page',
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
  templateUrl: './price-a-slot-page.html',
})
export class PriceASlotPage {
  private readonly store = inject(SlotsStore);

  protected readonly flow = injectFormFlow(
    'merchandising/slots/price-a-slot',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Price a slot',
      description: 'Say what a place costs per day.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('price-a-slot', this.flow.answers()),
    );
  }
}
